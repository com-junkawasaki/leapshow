export const REPO_FULL_NAME = "com-junkawasaki/leapshow" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-leapshow-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.leapshowpresentation" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiLeapshow" as const;
export const ONTOLOGY_DISPLAY_NAME = "LeapShow Presentation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing reveal.js-based presentation systems including slides, themes, plugins, and multiplexed remote sessions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "leapshowPresentationToRepositoryAnchor",
    "fromObject": "SlideDeck",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "leapshowPresentationToCanonicalParent",
    "fromObject": "SlideDeck",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/leapshow-presentation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SlideDeck": "entityId",
  "Slide": "entityId",
  "Theme": "entityId",
  "Plugin": "entityId",
  "RemoteSession": "entityId",
  "PrintExport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-slide-deck": {
    "objectType": "SlideDeck",
    "primaryKey": "entityId"
  },
  "activate-theme": {
    "objectType": "Theme",
    "primaryKey": "entityId"
  },
  "register-plugin": {
    "objectType": "Plugin",
    "primaryKey": "entityId"
  },
  "start-remote-session": {
    "objectType": "RemoteSession",
    "primaryKey": "entityId"
  },
  "generate-print-export": {
    "objectType": "PrintExport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
