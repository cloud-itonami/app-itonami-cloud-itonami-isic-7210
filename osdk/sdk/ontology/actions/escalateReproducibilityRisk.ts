import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateReproducibilityRisk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    codeAccessibility: {
      displayName: 'CodeAccessibility';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datasetAvailability: {
      displayName: 'DatasetAvailability';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    environmentSpec: {
      displayName: 'EnvironmentSpec';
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
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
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
   * Escalates a reproducibility risk screening to a higher review tier when the combined dataset and code accessibility scores fall below threshold.
   */
  export interface Params {
    readonly codeAccessibility: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetAvailability: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly environmentSpec: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly screenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a reproducibility risk screening to a higher review tier when the combined dataset and code accessibility scores fall below threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateReproducibilityRisk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateReproducibilityRisk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a reproducibility risk screening to a higher review tier when the combined dataset and code accessibility scores fall below threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} codeAccessibility
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} datasetAvailability
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} environmentSpec
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screenedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateReproducibilityRisk extends ActionDefinition<escalateReproducibilityRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateReproducibilityRisk';
    description: 'Escalates a reproducibility risk screening to a higher review tier when the combined dataset and code accessibility scores fall below threshold.';
    displayName: 'Escalate Reproducibility Risk';
    modifiedEntities: {
      ReproducibilityRisk: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateReproducibilityRisk.ParamsDefinition;
    rid: 'ri.action.escalate-reproducibility-risk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-reproducibility-risk';

    signatures: escalateReproducibilityRisk.Signatures;
  };
  apiName: 'escalateReproducibilityRisk';
  type: 'action';
  unsanitizedApiName: 'escalate-reproducibility-risk';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateReproducibilityRisk: escalateReproducibilityRisk = {
  apiName: 'escalateReproducibilityRisk',
  type: 'action',
  unsanitizedApiName: 'escalate-reproducibility-risk',
  osdkMetadata: $osdkMetadata,
};
