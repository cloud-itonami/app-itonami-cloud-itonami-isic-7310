export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7310" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.advertisingcampaignoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7310" as const;
export const ONTOLOGY_DISPLAY_NAME = "Advertising Campaign Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7310 advertising operations covering campaign intake, standards evidence, misleading-claim screening, placement, and creator tie-up with sponsorship-disclosure gating." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/advertising-campaign-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CampaignIntake": "entityId",
  "StandardsEvidence": "entityId",
  "MisleadingClaimScreening": "entityId",
  "CampaignPlacement": "entityId",
  "CreatorTieUp": "entityId",
  "SponsorshipDisclosure": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-campaign-intake": {
    "objectType": "CampaignIntake",
    "primaryKey": "entityId"
  },
  "assess-standards-evidence": {
    "objectType": "StandardsEvidence",
    "primaryKey": "entityId"
  },
  "screen-misleading-claims": {
    "objectType": "MisleadingClaimScreening",
    "primaryKey": "entityId"
  },
  "activate-campaign-placement": {
    "objectType": "CampaignPlacement",
    "primaryKey": "entityId"
  },
  "gate-creator-disclosure": {
    "objectType": "SponsorshipDisclosure",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
