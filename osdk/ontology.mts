import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCampaignIntake = defineObject({
  apiName: "CampaignIntake",
  displayName: "Campaign Intake",
  pluralDisplayName: "Campaign Intakes",
  description: "A submitted advertising campaign request with budget, target audience, and creative brief details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    budgetAmount: dbl(),
    targetAudience: str(),
    creativeBrief: str(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStandardsEvidence = defineObject({
  apiName: "StandardsEvidence",
  displayName: "Advertising Standards Evidence",
  pluralDisplayName: "Advertising Standards Evidences",
  description: "Evidence package documenting compliance with advertising standards for a campaign.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    assessmentScore: dbl(),
    reviewerNotes: str(),
    isCompliant: bool(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMisleadingClaimScreening = defineObject({
  apiName: "MisleadingClaimScreening",
  displayName: "Misleading Claim Screening",
  pluralDisplayName: "Misleading Claim Screenings",
  description: "Screening record that evaluates campaign claims for potential misleading content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimText: str(),
    riskLevel: str(),
    screeningResult: str(),
    flaggedTerms: str(),
    screenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignPlacement = defineObject({
  apiName: "CampaignPlacement",
  displayName: "Campaign Placement",
  pluralDisplayName: "Campaign Placements",
  description: "Record of where and how a campaign is placed across advertising platforms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platformName: str(),
    placementTier: str(),
    spendAmount: dbl(),
    isLive: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreatorTieUp = defineObject({
  apiName: "CreatorTieUp",
  displayName: "Creator Tie-Up",
  pluralDisplayName: "Creator Tie-Ups",
  description: "Commissioning record for a paid post from a named creator or influencer channel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    creatorChannelId: str(),
    commissionAmount: dbl(),
    isEligible: bool(),
    disclosureRequired: bool(),
    contractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSponsorshipDisclosure = defineObject({
  apiName: "SponsorshipDisclosure",
  displayName: "Sponsorship Disclosure",
  pluralDisplayName: "Sponsorship Disclosures",
  description: "Record tracking whether a creator tie-up includes required sponsorship disclosure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureText: str(),
    isVerified: bool(),
    verificationNotes: str(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasEvidence = defineLink({
  apiName: "campaignHasEvidence",
  one: {
    object: objCampaignIntake,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStandardsEvidence,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasScreening = defineLink({
  apiName: "campaignHasScreening",
  one: {
    object: objCampaignIntake,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMisleadingClaimScreening,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasPlacement = defineLink({
  apiName: "campaignHasPlacement",
  one: {
    object: objCampaignIntake,
    metadata: {
      apiName: "placementRecords",
      displayName: "placementRecords",
      pluralDisplayName: "placementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignPlacement,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasCreatorTieUp = defineLink({
  apiName: "campaignHasCreatorTieUp",
  one: {
    object: objCampaignIntake,
    metadata: {
      apiName: "tieUpRecords",
      displayName: "tieUpRecords",
      pluralDisplayName: "tieUpRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreatorTieUp,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCreatorTieUpHasDisclosure = defineLink({
  apiName: "creatorTieUpHasDisclosure",
  one: {
    object: objCreatorTieUp,
    metadata: {
      apiName: "disclosureRecords",
      displayName: "disclosureRecords",
      pluralDisplayName: "disclosureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSponsorshipDisclosure,
    metadata: {
      apiName: "parentTieUp",
      displayName: "parentTieUp",
      pluralDisplayName: "parentTieUp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitCampaignIntake = defineCreateObjectAction({
  objectType: objCampaignIntake,
  apiName: "submit-campaign-intake",
  displayName: "Submit Campaign Intake",
  description: "Creates a new campaign intake record with budget, audience, and creative brief details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    budgetAmount: reqDbl(),
    targetAudience: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessStandardsEvidence = defineCreateObjectAction({
  objectType: objStandardsEvidence,
  apiName: "assess-standards-evidence",
  displayName: "Assess Standards Evidence",
  description: "Runs an advertising standards assessment on an evidence package and records the compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    assessmentScore: reqDbl(),
    reviewerNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenMisleadingClaims = defineCreateObjectAction({
  objectType: objMisleadingClaimScreening,
  apiName: "screen-misleading-claims",
  displayName: "Screen Misleading Claims",
  description: "Evaluates campaign claims against misleading-claim-risk criteria and assigns a risk level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimText: reqStr(),
    riskLevel: reqStr(),
    screeningResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCampaignPlacement = defineCreateObjectAction({
  objectType: objCampaignPlacement,
  apiName: "activate-campaign-placement",
  displayName: "Activate Campaign Placement",
  description: "Sets a campaign placement to live status and records the start timestamp and spend.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platformName: reqStr(),
    placementTier: reqStr(),
    spendAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateCreatorDisclosure = defineCreateObjectAction({
  objectType: objSponsorshipDisclosure,
  apiName: "gate-creator-disclosure",
  displayName: "Gate Creator Disclosure",
  description: "Verifies that a creator tie-up includes required sponsorship disclosure and marks it as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureText: reqStr(),
    isVerified: reqBool(),
    verificationNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
