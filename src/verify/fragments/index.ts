export {
  openAttestationDidSignedDocumentStatus,
  openAttestationDnsDidIdentityProof,
  openAttestationDnsTxtIdentityProof,
  openAttestationEthereumDocumentStoreStatus,
  openAttestationEthereumTokenRegistryStatus,
  openAttestationHash,
} from '@tradetrust-tt/tt-verify';
export { w3cSignatureIntegrity } from './document-integrity/w3cSignatureIntegrity';
export { ecdsaW3CSignatureIntegrity } from './document-integrity/ecdsaW3CSignatureIntegrity';
export {
  credentialStatusTransferableRecordVerifier,
  TRANSFERABLE_RECORDS_TYPE,
} from './document-status/transferableRecords/transferableRecordVerifier';
export { w3cCredentialStatus } from './document-status/w3cCredentialStatus';
export { w3cIssuerIdentity } from './issuer-identity/w3cIssuerIdentity';
export { w3cEmptyCredentialStatus } from './document-status/w3cEmptyCredentialStatus';

export {
  // The codes are the contract a consumer keys copy off, so the enum has to be reachable —
  // `reason.codeString` alone would leave callers comparing bare strings.
  W3CVpCode,
  w3cVpCredentialStatus,
  w3cVpIssuerIdentity,
  w3cVpSignatureIntegrity,
} from './presentation/w3cVpVerifier';

export {
  credentialStatusObligationRecordVerifier,
  OBLIGATION_RECORDS_TYPE,
} from './document-status/obligationRecords/obligationRecordVerifier';
