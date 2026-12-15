import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCampaignPlacement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLive: {
      displayName: 'IsLive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    placementTier: {
      displayName: 'PlacementTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    platformName: {
      displayName: 'PlatformName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spendAmount: {
      displayName: 'SpendAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets a campaign placement to live status and records the start timestamp and spend.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly placementTier: ActionParam.PrimitiveType<'string'>;

    readonly platformName: ActionParam.PrimitiveType<'string'>;

    readonly spendAmount: ActionParam.PrimitiveType<'double'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a campaign placement to live status and records the start timestamp and spend.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCampaignPlacement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCampaignPlacement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a campaign placement to live status and records the start timestamp and spend.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLive]
 * @param {ActionParam.PrimitiveType<"string">} placementTier
 * @param {ActionParam.PrimitiveType<"string">} platformName
 * @param {ActionParam.PrimitiveType<"double">} spendAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCampaignPlacement extends ActionDefinition<activateCampaignPlacement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCampaignPlacement';
    description: 'Sets a campaign placement to live status and records the start timestamp and spend.';
    displayName: 'Activate Campaign Placement';
    modifiedEntities: {
      CampaignPlacement: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCampaignPlacement.ParamsDefinition;
    rid: 'ri.action.activate-campaign-placement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-campaign-placement';

    signatures: activateCampaignPlacement.Signatures;
  };
  apiName: 'activateCampaignPlacement';
  type: 'action';
  unsanitizedApiName: 'activate-campaign-placement';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCampaignPlacement: activateCampaignPlacement = {
  apiName: 'activateCampaignPlacement',
  type: 'action',
  unsanitizedApiName: 'activate-campaign-placement',
  osdkMetadata: $osdkMetadata,
};
