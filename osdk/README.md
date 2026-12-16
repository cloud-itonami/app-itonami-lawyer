<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-lawyer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-lawyer-v1`
- **Display Name**: Lawyer Attorney Portal Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `lawyerAttorneyPortalToRepositoryAnchor` -> `gov.RepositoryAnchor`, `lawyerAttorneyPortalToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LegalMatter` (PK: `entityId`) — A legal matter or case managed by an attorney, representing the core unit of legal work.
- `MatterWorkspace` (PK: `entityId`) — A collaborative workspace associated with a legal matter, containing documents, notes, and assigned personnel.
- `GrantRequest` (PK: `entityId`) — A request for legal assistance or resource allocation that must be accepted or declined by an attorney.
- `DocumentDraft` (PK: `entityId`) — A draft legal document produced within a matter workspace, potentially AI-assisted.
- `WorkLogEntry` (PK: `entityId`) — A time-tracking entry recording work performed on a legal matter.
- `AttorneyProfile` (PK: `entityId`) — Profile record for an attorney practicing in the portal, including credentials and availability.
