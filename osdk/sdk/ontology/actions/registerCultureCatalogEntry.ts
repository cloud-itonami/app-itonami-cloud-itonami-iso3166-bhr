import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCultureCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    nameArabic: {
      displayName: 'NameArabic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nameEnglish: {
      displayName: 'NameEnglish';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statuteId: {
      displayName: 'StatuteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Adds a new entry to the national cultural catalog after verifying the cited source URL was actually fetched and read.
   */
  export interface Params {
    readonly catalogEntryId: ActionParam.PrimitiveType<'string'>;

    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nameArabic: ActionParam.PrimitiveType<'string'>;

    readonly nameEnglish: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly statuteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new entry to the national cultural catalog after verifying the cited source URL was actually fetched and read.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCultureCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCultureCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new entry to the national cultural catalog after verifying the cited source URL was actually fetched and read.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogEntryId
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nameArabic
 * @param {ActionParam.PrimitiveType<"string">} nameEnglish
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"string">} [statuteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCultureCatalogEntry extends ActionDefinition<registerCultureCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCultureCatalogEntry';
    description: 'Adds a new entry to the national cultural catalog after verifying the cited source URL was actually fetched and read.';
    displayName: 'Register Culture Catalog Entry';
    modifiedEntities: {
      CultureCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCultureCatalogEntry.ParamsDefinition;
    rid: 'ri.action.register-culture-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-culture-catalog-entry';

    signatures: registerCultureCatalogEntry.Signatures;
  };
  apiName: 'registerCultureCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'register-culture-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCultureCatalogEntry: registerCultureCatalogEntry = {
  apiName: 'registerCultureCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'register-culture-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
