import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSlideDeck = defineObject({
  apiName: "SlideDeck",
  displayName: "Slide Deck",
  pluralDisplayName: "Slide Decks",
  description: "A collection of ordered slides forming a complete presentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deckTitle: str(),
    slideCount: int(),
    isPublished: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSlide = defineObject({
  apiName: "Slide",
  displayName: "Slide",
  pluralDisplayName: "Slides",
  description: "An individual slide within a presentation deck.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slideIndex: int(),
    slideContent: str(),
    isFragmented: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTheme = defineObject({
  apiName: "Theme",
  displayName: "Theme",
  pluralDisplayName: "Themes",
  description: "A visual theme configuration for slide rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    themeName: str(),
    sourceFile: str(),
    isActive: bool(),
    compiledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlugin = defineObject({
  apiName: "Plugin",
  displayName: "Plugin",
  pluralDisplayName: "Plugins",
  description: "An extendable plugin module that adds functionality to the presentation engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pluginName: str(),
    entryPoint: str(),
    isEnabled: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemoteSession = defineObject({
  apiName: "RemoteSession",
  displayName: "Remote Session",
  pluralDisplayName: "Remote Sessions",
  description: "A multiplexed remote control session allowing synchronized slide navigation across devices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionCode: str(),
    connectedDevices: int(),
    isMasterActive: bool(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrintExport = defineObject({
  apiName: "PrintExport",
  displayName: "Print Export",
  pluralDisplayName: "Print Exports",
  description: "A generated PDF or paper export of a slide deck for offline distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exportFormat: str(),
    pageCount: int(),
    isArchived: bool(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsSlide = defineLink({
  apiName: "containsSlide",
  one: {
    object: objSlideDeck,
    metadata: {
      apiName: "childSlides",
      displayName: "childSlides",
      pluralDisplayName: "childSlides",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlide,
    metadata: {
      apiName: "parentDeck",
      displayName: "parentDeck",
      pluralDisplayName: "parentDeck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppliesTheme = defineLink({
  apiName: "appliesTheme",
  one: {
    object: objSlideDeck,
    metadata: {
      apiName: "appliedThemes",
      displayName: "appliedThemes",
      pluralDisplayName: "appliedThemes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTheme,
    metadata: {
      apiName: "targetDeck",
      displayName: "targetDeck",
      pluralDisplayName: "targetDeck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUsesPlugin = defineLink({
  apiName: "usesPlugin",
  one: {
    object: objSlideDeck,
    metadata: {
      apiName: "enabledPlugins",
      displayName: "enabledPlugins",
      pluralDisplayName: "enabledPlugins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlugin,
    metadata: {
      apiName: "hostDeck",
      displayName: "hostDeck",
      pluralDisplayName: "hostDeck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostsSession = defineLink({
  apiName: "hostsSession",
  one: {
    object: objSlideDeck,
    metadata: {
      apiName: "activeSessions",
      displayName: "activeSessions",
      pluralDisplayName: "activeSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemoteSession,
    metadata: {
      apiName: "hostingDeck",
      displayName: "hostingDeck",
      pluralDisplayName: "hostingDeck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesExport = defineLink({
  apiName: "producesExport",
  one: {
    object: objSlideDeck,
    metadata: {
      apiName: "generatedExports",
      displayName: "generatedExports",
      pluralDisplayName: "generatedExports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintExport,
    metadata: {
      apiName: "sourceDeck",
      displayName: "sourceDeck",
      pluralDisplayName: "sourceDeck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "leapshowPresentationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "leapshowPresentationGovernedRecords",
      displayName: "leapshowPresentationGovernedRecords",
      pluralDisplayName: "leapshowPresentationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlideDeck,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "leapshowPresentationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "leapshowPresentationDomainItems",
      displayName: "leapshowPresentationDomainItems",
      pluralDisplayName: "leapshowPresentationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlideDeck,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishSlideDeck = defineCreateObjectAction({
  objectType: objSlideDeck,
  apiName: "publish-slide-deck",
  displayName: "Publish Slide Deck",
  description: "Marks a slide deck as published and makes it available for remote sessions and exports.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deckTitle: reqStr(),
    slideCount: reqInt(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateTheme = defineCreateObjectAction({
  objectType: objTheme,
  apiName: "activate-theme",
  displayName: "Activate Theme",
  description: "Sets a theme as the active visual style for associated slide decks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    themeName: reqStr(),
    sourceFile: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPlugin = defineCreateObjectAction({
  objectType: objPlugin,
  apiName: "register-plugin",
  displayName: "Register Plugin",
  description: "Registers a new plugin module and enables it for use in presentations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pluginName: reqStr(),
    entryPoint: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartRemoteSession = defineCreateObjectAction({
  objectType: objRemoteSession,
  apiName: "start-remote-session",
  displayName: "Start Remote Session",
  description: "Initiates a new multiplexed remote control session for synchronized slide navigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionCode: reqStr(),
    connectedDevices: reqInt(),
    isMasterActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGeneratePrintExport = defineCreateObjectAction({
  objectType: objPrintExport,
  apiName: "generate-print-export",
  displayName: "Generate Print Export",
  description: "Creates a PDF or paper export of the slide deck using the print-pdf plugin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exportFormat: reqStr(),
    pageCount: reqInt(),
    isArchived: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
