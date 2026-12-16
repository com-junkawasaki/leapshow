<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/leapshow — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-leapshow-v1`
- **Display Name**: LeapShow Presentation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `leapshowPresentationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `leapshowPresentationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SlideDeck` (PK: `entityId`) — A collection of ordered slides forming a complete presentation.
- `Slide` (PK: `entityId`) — An individual slide within a presentation deck.
- `Theme` (PK: `entityId`) — A visual theme configuration for slide rendering.
- `Plugin` (PK: `entityId`) — An extendable plugin module that adds functionality to the presentation engine.
- `RemoteSession` (PK: `entityId`) — A multiplexed remote control session allowing synchronized slide navigation across devices.
- `PrintExport` (PK: `entityId`) — A generated PDF or paper export of a slide deck for offline distribution.
