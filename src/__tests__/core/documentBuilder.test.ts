import { describe, it, expect, beforeEach } from 'vitest';
import { DocumentBuilder } from '../../core/documentBuilder';
import {
  compressTemplate,
  decompressInlineHtmlTemplate,
  findInlineHtmlTemplateRenderMethod,
} from '../../inline-html-template';
import { verifyW3CSignature } from '../../w3c';
import {
  Bbs2023PrivateKeyPair,
  CryptoSuite,
  PrivateKeyPair,
  VerificationType,
} from '@trustvc/w3c-issuer';

const amoyRpcUrl = process.env.AMOY_RPC || 'https://polygon-amoy-bor-rpc.publicnode.com';

// -----------------------------
// Note: Dummy/test cryptographic key pairs for local development and CI/CD.
// Used for signing/verifying credentials only. Not for production. Do not control funds.
// -----------------------------

const BBS2020testPrivateKey: PrivateKeyPair = {
  // test key for BBS 2020 signing
  id: 'did:web:trustvc.github.io:did:1#keys-1',
  controller: 'did:web:trustvc.github.io:did:1',
  type: VerificationType.Bls12381G2Key2020,
  publicKeyBase58:
    'oRfEeWFresvhRtXCkihZbxyoi2JER7gHTJ5psXhHsdCoU1MttRMi3Yp9b9fpjmKh7bMgfWKLESiK2YovRd8KGzJsGuamoAXfqDDVhckxuc9nmsJ84skCSTijKeU4pfAcxeJ',
  privateKeyBase58: '4LDU56PUhA9ZEutnR1qCWQnUhtLtpLu2EHSq4h1o7vtF',
};

const ECDSAtestPrivateKey: PrivateKeyPair = {
  // test key for ECDSA signing
  '@context': 'https://w3id.org/security/multikey/v1',
  id: 'did:web:trustvc.github.io:did:1#multikey-1',
  type: VerificationType.Multikey,
  controller: 'did:web:trustvc.github.io:did:1',
  publicKeyMultibase: 'zDnaemDNwi4G5eTzGfRooFFu5Kns3be6yfyVNtiaMhWkZbwtc',
  secretKeyMultibase: 'z42tmUXTVn3n9BihE6NhdMpvVBTnFTgmb6fw18o5Ud6puhRW',
};

const bbs2023KeyPair: Bbs2023PrivateKeyPair = {
  // test key for BBS 2023 signing
  '@context': 'https://w3id.org/security/multikey/v1',
  id: 'did:web:trustvc.github.io:did:1#multikey-2',
  type: VerificationType.Multikey,
  controller: 'did:web:trustvc.github.io:did:1',
  publicKeyMultibase:
    'zUC7HnpncVAkTjtL6B8prX6bQM2WA5sJ7rXFeCqyrvPnrzoFBjYsVUTNwzhhPUazja73tWwPeEBWCUgq5qBSrtrXiYhVvBCgZPTCiWANj7TSiZJ6SnyC3pkt94GiuChhAvmRRbt',
  secretKeyMultibase: 'z488ur1KSFDd3Y1L6pXcPrZRjE18PNBhgzwJvMeoSxKPNysj',
};

// did:key variant of the ECDSA-SD-2023 key pair. Same secret material, but the
// id/controller use the canonical did:key form so the issuer is self-certifying.
const ECDSA_DIDKEY_PK_MB = 'zDnaemDNwi4G5eTzGfRooFFu5Kns3be6yfyVNtiaMhWkZbwtc';
const ECDSA_DIDKEY_DID = `did:key:${ECDSA_DIDKEY_PK_MB}`;
const ECDSAtestPrivateKeyDidKey: PrivateKeyPair = {
  '@context': 'https://w3id.org/security/multikey/v1',
  id: `${ECDSA_DIDKEY_DID}#${ECDSA_DIDKEY_PK_MB}`,
  type: VerificationType.Multikey,
  controller: ECDSA_DIDKEY_DID,
  publicKeyMultibase: ECDSA_DIDKEY_PK_MB,
  secretKeyMultibase: 'z42tmUXTVn3n9BihE6NhdMpvVBTnFTgmb6fw18o5Ud6puhRW',
};

describe('DocumentBuilder data model 2.0 using ECDSA', () => {
  let documentBuilder: DocumentBuilder;

  beforeEach(() => {
    documentBuilder = new DocumentBuilder({
      '@context': 'https://trustvc.io/context/bill-of-lading.json',
    }).credentialSubject({ type: ['BillOfLading'] });
  });

  describe('Initialization', () => {
    it('should initialize with default context and type', async () => {
      const signedDocument = await documentBuilder.sign(ECDSAtestPrivateKey, 'ecdsa-sd-2023');
      expect(signedDocument).toMatchObject({
        '@context': expect.arrayContaining([
          'https://www.w3.org/ns/credentials/v2',
          'https://w3id.org/security/data-integrity/v2',
          'https://trustvc.io/context/bill-of-lading.json',
        ]),
        type: expect.arrayContaining(['VerifiableCredential']),
      });
    });
  });

  describe('toString()', () => {
    it('should return the current state of the document as a JSON string', () => {
      const expectedJson = JSON.stringify(
        {
          '@context': [
            'https://www.w3.org/ns/credentials/v2',
            'https://trustvc.io/context/bill-of-lading.json',
          ],
          type: ['VerifiableCredential'],
          credentialSubject: { type: ['BillOfLading'] },
        },
        null,
        2,
      );

      expect(documentBuilder.toString()).toBe(expectedJson);
    });
  });

  describe('Validation Errors', () => {
    it('should throw an error when required fields are missing', async () => {
      await expect(new DocumentBuilder({}).sign(ECDSAtestPrivateKey)).rejects.toThrow(
        'Validation Error: Missing required field "credentialSubject" in the credential.',
      );
    });

    it('should throw an error when document is already signed', async () => {
      await documentBuilder.sign(ECDSAtestPrivateKey);
      expect(() =>
        documentBuilder.credentialStatus({
          chain: 'amoy',
          chainId: 80002,
          tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
          rpcProviderUrl: amoyRpcUrl,
        }),
      ).toThrow('Configuration Error: Document is already signed.');
    });
  });

  describe('Credential Status Configuration', () => {
    it('should configure transferableRecords correctly', () => {
      documentBuilder.credentialStatus({
        chain: 'amoy',
        chainId: 80002,
        tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
        rpcProviderUrl: amoyRpcUrl,
      });
      expect(documentBuilder).toBeDefined();
    });

    it('should configure verifiableDocument correctly', () => {
      documentBuilder.credentialStatus({
        url: 'https://trustvc.github.io/did/credentials/statuslist/1',
        index: 10,
      });
      expect(documentBuilder).toBeDefined();
    });

    it('should throw an error when both transferableRecords and verifiableDocument properties are provided', () => {
      expect(() =>
        documentBuilder.credentialStatus({
          chain: 'amoy',
          chainId: 80002,
          tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
          rpcProviderUrl: amoyRpcUrl,
          url: 'https://trustvc.github.io/did/credentials/statuslist/1',
          index: 10,
        }),
      ).toThrow(
        'Configuration Error: Do not mix transferable records and verifiable document properties.',
      );
    });

    it('should throw an error when required fields for credential status are missing', () => {
      expect(() =>
        documentBuilder.credentialStatus({
          url: 'https://trustvc.github.io/did/credentials/statuslist/1',
        } as any),
      ).toThrow('Configuration Error: Missing required fields for credential status.');
    });
  });

  describe('Sign, Derive and Verify', () => {
    it('should sign, derive and verify the document successfully for transferableRecords using ECDSA', async () => {
      documentBuilder.credentialStatus({
        chain: 'amoy',
        chainId: 80002,
        tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
        rpcProviderUrl: amoyRpcUrl,
      });
      const signedDocument = await documentBuilder.sign(ECDSAtestPrivateKey);
      expect(signedDocument).toBeDefined();
      const derivedDocument = await documentBuilder.derive([]);
      expect(derivedDocument).toBeDefined();
      const verificationResult = await documentBuilder.verify();
      expect(verificationResult).toBe(true);
    }, 10000);

    it('should sign, derive and verify the document successfully for verifiableDocument using ECDSA', async () => {
      documentBuilder.credentialStatus({
        url: 'https://trustvc.github.io/did/credentials/statuslist/1',
        index: 10, // Not revoked
      });
      const signedDocument = await documentBuilder.sign(ECDSAtestPrivateKey);
      expect(signedDocument).toBeDefined();
      const derivedDocument = await documentBuilder.derive([]);
      expect(derivedDocument).toBeDefined();
      const verificationResult = await documentBuilder.verify();
      expect(verificationResult).toBe(true);
    }, 10000);

    it('should sign, derive and verify the document successfully for transferableRecords using BBS2023', async () => {
      documentBuilder.credentialStatus({
        chain: 'amoy',
        chainId: 80002,
        tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
        rpcProviderUrl: amoyRpcUrl,
      });
      const signedDocument = await documentBuilder.sign(bbs2023KeyPair, CryptoSuite.Bbs2023);
      expect(signedDocument).toBeDefined();
      const derivedDocument = await documentBuilder.derive([]);
      expect(derivedDocument).toBeDefined();
      const verificationResult = await documentBuilder.verify();
      expect(verificationResult).toBe(true);
    }, 10000);

    it('should sign, derive and verify the document successfully for verifiableDocument using BBS2023', async () => {
      documentBuilder.credentialStatus({
        url: 'https://trustvc.github.io/did/credentials/statuslist/1',
        index: 10, // Not revoked
      });
      const signedDocument = await documentBuilder.sign(bbs2023KeyPair, CryptoSuite.Bbs2023);
      expect(signedDocument).toBeDefined();
      const derivedDocument = await documentBuilder.derive([]);
      expect(derivedDocument).toBeDefined();
      const verificationResult = await documentBuilder.verify();
      expect(verificationResult).toBe(true);
    }, 10000);

    it('should sign, derive and verify the document successfully for verifiableDocument using a did:key issuer (ECDSA-SD-2023)', async () => {
      documentBuilder.credentialStatus({
        url: 'https://trustvc.github.io/did/credentials/statuslist/1',
        index: 10, // Not revoked
      });
      const signedDocument = await documentBuilder.sign(ECDSAtestPrivateKeyDidKey);
      expect(signedDocument).toBeDefined();
      expect(signedDocument.issuer).toBe(ECDSA_DIDKEY_DID);
      expect(signedDocument.proof.verificationMethod).toBe(ECDSAtestPrivateKeyDidKey.id);
      const derivedDocument = await documentBuilder.derive([]);
      expect(derivedDocument).toBeDefined();
      const verificationResult = await documentBuilder.verify();
      expect(verificationResult).toBe(true);
    }, 10000);
  });

  describe('Error Handling', () => {
    it('Should throw error if document builder initialized with data model v1.1 context', () => {
      expect(
        () => new DocumentBuilder({ '@context': ['https://www.w3.org/2018/credentials/v1'] }),
      ).toThrow('Document builder does not support data model v1.1.');
    });

    it('Should throw an error when trying to verify without deriving using ECDSA', async () => {
      documentBuilder.credentialStatus({
        chain: 'amoy',
        chainId: 80002,
        tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
        rpcProviderUrl: amoyRpcUrl,
      });
      const signedDocument = await documentBuilder.sign(ECDSAtestPrivateKey);
      expect(signedDocument).toBeDefined();
      await expect(documentBuilder.verify()).rejects.toThrow(
        'Verification Error: Document is not derived yet. Use derive() first.',
      );
    });

    it('Should throw an error when trying to verify without deriving using BBS2023', async () => {
      documentBuilder.credentialStatus({
        chain: 'amoy',
        chainId: 80002,
        tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
        rpcProviderUrl: amoyRpcUrl,
      });
      const signedDocument = await documentBuilder.sign(bbs2023KeyPair, CryptoSuite.Bbs2023);
      expect(signedDocument).toBeDefined();
      await expect(documentBuilder.verify()).rejects.toThrow(
        'Verification Error: Document is not derived yet. Use derive() first.',
      );
    });

    it('should throw an error for an unsupported chain ID', async () => {
      documentBuilder.credentialStatus({
        chain: 'unknown-chain',
        chainId: 999999, // Invalid chainId
        tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
        rpcProviderUrl: amoyRpcUrl,
      });
      await expect(documentBuilder.sign(ECDSAtestPrivateKey)).rejects.toThrow(
        'Unsupported Chain: Chain ID 999999 is not supported.',
      );
    });

    it('should throw an error when unable to verify token registry', async () => {
      documentBuilder.credentialStatus({
        chain: 'amoy',
        chainId: 80002,
        tokenRegistry: '0x71D28767662cB233F887aD2Bb65d048d760bA694',
        rpcProviderUrl: 'https://invalid-rpc-url', // Invalid RPC URL
      });
      await expect(documentBuilder.sign(ECDSAtestPrivateKey)).rejects.toThrow(
        'Network Error: Unable to verify token registry. Please check the RPC URL or token registry address.',
      );
    }, 45_000);

    it('should throw an error when signing a document with a revoked credential status', async () => {
      documentBuilder.credentialStatus({
        url: 'https://trustvc.github.io/did/credentials/statuslist/1',
        index: 5, // Revoked
      });
      await expect(documentBuilder.sign(ECDSAtestPrivateKey)).rejects.toThrow(
        'Credential Verification Failed: Invalid credential status detected.',
      );
    });

    it('should throw an error when signing a document with an invalid credential status', async () => {
      documentBuilder.credentialStatus({
        url: 'https://trustvc.github.io/did/credentials/statuslist/30202', // Invalid URL (404)
        index: 10,
      });
      await expect(documentBuilder.sign(ECDSAtestPrivateKey)).rejects.toThrowError(
        /Credential Verification Failed:/,
      );
    });

    it('should throw error when trying to sign with BbsBlsSignature2020', async () => {
      await expect(
        documentBuilder.sign(BBS2020testPrivateKey, 'BbsBlsSignature2020' as any),
      ).rejects.toThrow(
        'BbsBlsSignature2020 is no longer supported. Please use the latest cryptosuite versions instead',
      );
    });
  });

  describe('validUntil', () => {
    it('should set valid until (expiration) date when given a string', () => {
      documentBuilder.expirationDate('2025-12-31T23:59:59Z');
      expect(documentBuilder['document'].validUntil).toBe('2025-12-31T23:59:59Z');
    });

    it('should set valid until (expiration) date when given a Date object', () => {
      const date = new Date('2025-12-31T23:59:59Z');
      documentBuilder.expirationDate(date);
      expect(documentBuilder['document'].validUntil).toBe(date.toISOString());
    });
  });

  describe('renderMethod', () => {
    it('should set the render method', async () => {
      const method = {
        id: 'https://localhost:3000/renderer',
        type: 'EMBEDDED_RENDERER',
        templateName: 'BILL_OF_LADING',
      };

      documentBuilder.renderMethod({
        id: 'https://localhost:3000/renderer',
        type: 'EMBEDDED_RENDERER',
        templateName: 'BILL_OF_LADING',
      });
      expect(documentBuilder['document'].renderMethod).toEqual([method]);
      expect(documentBuilder['document']['@context']).toContain(
        'https://trustvc.io/context/render-method-context-v2.json',
      );
    });
  });

  describe('inlineHtmlTemplate', () => {
    const embedded = {
      id: 'https://generic-templates.tradetrust.io',
      type: 'EMBEDDED_RENDERER',
      templateName: 'BILL_OF_LADING',
    };
    const template = {
      templateName: 'BILL_OF_LADING',
      html: '<h1 data-field="blNumber"></h1>',
      css: 'h1 { color: navy; }',
    };

    it('adds an INLINE_HTML_TEMPLATE entry after the EMBEDDED_RENDERER entry, in either call order', async () => {
      const compressed = await compressTemplate(template);
      const inline = { type: 'INLINE_HTML_TEMPLATE', template: compressed };

      documentBuilder.inlineHtmlTemplate(compressed).renderMethod(embedded);
      expect(documentBuilder['document'].renderMethod).toEqual([embedded, inline]);

      const other = new DocumentBuilder({}).renderMethod(embedded).inlineHtmlTemplate(compressed);
      expect(other['document'].renderMethod).toEqual([embedded, inline]);
      expect(other['document']['@context']).toContain(
        'https://trustvc.io/context/render-method-context-v2.json',
      );
    });

    it('replaces a previous inline HTML template instead of adding a second one', async () => {
      const first = await compressTemplate(template);
      const second = await compressTemplate({ ...template, css: 'h1 { color: red; }' });

      documentBuilder.renderMethod(embedded).inlineHtmlTemplate(first).inlineHtmlTemplate(second);
      expect(documentBuilder['document'].renderMethod).toEqual([
        embedded,
        { type: 'INLINE_HTML_TEMPLATE', template: second },
      ]);
    });

    it('rejects a template that was not compressed with compressTemplate()', () => {
      expect(() => documentBuilder.inlineHtmlTemplate(JSON.stringify(template))).toThrow(
        'Configuration Error: inlineHtmlTemplate expects a template compressed with compressTemplate().',
      );
      expect(() => documentBuilder.inlineHtmlTemplate(template as never)).toThrow(
        'Configuration Error: inlineHtmlTemplate expects a template compressed with compressTemplate().',
      );
    });

    it('signs, derives and verifies with the template covered by the proof', async () => {
      documentBuilder
        .credentialSubject({ type: ['BillOfLading'], blNumber: 'BL-001' })
        .renderMethod(embedded)
        .inlineHtmlTemplate(await compressTemplate(template));

      // Callers make /renderMethod mandatory so a derived copy can't drop the template.
      const signed = await documentBuilder.sign(ECDSAtestPrivateKeyDidKey, 'ecdsa-sd-2023', {
        mandatoryPointers: ['/renderMethod'],
      });
      const derived = await documentBuilder.derive([]);
      expect(derived.renderMethod).toEqual(signed.renderMethod);
      expect(await documentBuilder.verify()).toBe(true);

      const restored = await decompressInlineHtmlTemplate(derived);
      expect(findInlineHtmlTemplateRenderMethod(restored)?.template).toEqual(template);

      const tampered = {
        ...derived,
        renderMethod: [
          embedded,
          {
            type: 'INLINE_HTML_TEMPLATE',
            template: await compressTemplate({ ...template, html: '<h1>forged</h1>' }),
          },
        ],
      };
      const tamperedResult = await verifyW3CSignature(tampered as never);
      expect(tamperedResult.verified).toBe(false);
    }, 10000);
  });

  describe('qrCode', () => {
    it('should set the qrcode method', async () => {
      const method = {
        uri: 'https://localhost:3000/qrcode',
        type: 'TrustVCQRCode',
      };

      documentBuilder.qrCode({
        uri: 'https://localhost:3000/qrcode',
        type: 'TrustVCQRCode',
      });
      expect(documentBuilder['document'].qrCode).toEqual(method);
      expect(documentBuilder['document']['@context']).toContain(
        'https://trustvc.io/context/qrcode-context.json',
      );
    });
  });
});
