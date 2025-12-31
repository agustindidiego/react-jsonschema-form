import {
  FieldProps,
  getTemplate,
  getUiOptions,
  StrictRJSFSchema,
  RJSFSchema,
  FormContextType,
  getTestIds,
  useDeepCompareMemo,
  FieldPathId,
} from '@rjsf/utils';
import get from 'lodash/get';
import {
  computeFieldUiSchema,
  computeUIComponentPropsFromGridSchema,
  getSchemaDetailsForField,
} from './LayoutGridField';

/** Type used to represent an object that contains anything */
type ConfigObject = Record<string, any>;

/**
 * The props for the LayoutTabFieldItem.
 */
type LayoutTabFieldItemProps<
  T = any,
  S extends StrictRJSFSchema = RJSFSchema,
  F extends FormContextType = any,
> = FieldProps<T, S, F> & {
  /** The string or object that represents the configuration for the grid field */
  gridSchema?: ConfigObject | string;
};

/**
 * Renders the field described by `gridSchema`, mimicking LayoutGridFieldComponent logic.
 */
function LayoutTabFieldItem<T = any, S extends StrictRJSFSchema = RJSFSchema, F extends FormContextType = any>(
  props: LayoutTabFieldItemProps<T, S, F>,
) {
  const {
    gridSchema,
    schema: initialSchema,
    uiSchema,
    errorSchema,
    fieldPathId,
    onBlur,
    onFocus,
    formData,
    readonly,
    registry,
    ...otherProps
  } = props;
  const { onChange } = otherProps;
  const { fields } = registry;
  const { SchemaField, LayoutMultiSchemaField } = fields;
  const LAYOUT_GRID_FIELD_TEST_IDS = getTestIds();

  const uiComponentProps = computeUIComponentPropsFromGridSchema(registry, gridSchema);
  const { name, UIComponent, uiProps } = uiComponentProps;
  const {
    schema,
    isRequired,
    isReadonly,
    optionsInfo,
    fieldPathId: fieldIdSchema,
  } = getSchemaDetailsForField<T, S, F>(registry, name, initialSchema, formData, fieldPathId);
  const memoFieldPathId = useDeepCompareMemo<FieldPathId>(fieldIdSchema);

  if (uiComponentProps.rendered) {
    return uiComponentProps.rendered;
  }

  if (schema) {
    const Field = optionsInfo?.hasDiscriminator ? LayoutMultiSchemaField : SchemaField;
    const { fieldUiSchema, uiReadonly } = computeFieldUiSchema<T, S, F>(name, uiProps, uiSchema, isReadonly, readonly);

    return (
      <Field
        data-testid={
          optionsInfo?.hasDiscriminator
            ? LAYOUT_GRID_FIELD_TEST_IDS.layoutMultiSchemaField
            : LAYOUT_GRID_FIELD_TEST_IDS.field
        }
        {...otherProps}
        name={name}
        required={isRequired}
        readonly={uiReadonly}
        schema={schema}
        uiSchema={fieldUiSchema}
        errorSchema={get(errorSchema, name)}
        fieldPathId={memoFieldPathId}
        formData={get(formData, name)}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        options={optionsInfo?.options}
        registry={registry}
      />
    );
  }

  if (UIComponent) {
    return (
      <UIComponent
        data-testid={LAYOUT_GRID_FIELD_TEST_IDS.uiComponent}
        {...otherProps}
        name={name}
        required={isRequired}
        formData={formData}
        readOnly={!!isReadonly || readonly}
        errorSchema={errorSchema}
        uiSchema={uiSchema}
        schema={initialSchema}
        fieldPathId={fieldPathId}
        onBlur={onBlur}
        onFocus={onFocus}
        registry={registry}
        {...uiProps}
      />
    );
  }
  return null;
}

/**
 * The LayoutTabField is a field that renders a tabbed layout based on the `ui:layoutTab` option.
 * It uses the `TabsTemplate` to render the tabs and renders fields directly inside each tab.
 */
export default function LayoutTabField<
  T = any,
  S extends StrictRJSFSchema = RJSFSchema,
  F extends FormContextType = any,
>(props: FieldProps<T, S, F>) {
  const { uiSchema, registry } = props;
  const uiOptions = getUiOptions<T, S, F>(uiSchema);
  const layoutTab = uiOptions['ui:layoutTab'];

  if (!layoutTab || !Array.isArray(layoutTab['ui:tabs'])) {
    return null;
  }

  const tabsConfig = layoutTab['ui:tabs'];
  // We use 'TabsTemplate' string here.
  const TabsTemplate = getTemplate<any, T, S, F>('TabsTemplate', registry, uiOptions) as React.ComponentType<any>;

  if (!TabsTemplate) {
    return null;
  }

  const renderedTabs = tabsConfig.map((tab: any, index: number) => {
    const { title, children } = tab['ui:tab'];

    // Check if children is an array, if so map over it
    const tabContent = Array.isArray(children) ? (
      <>
        {children.map((child: any, childIndex: number) => (
          <LayoutTabFieldItem<T, S, F> key={childIndex} {...props} gridSchema={child} />
        ))}
      </>
    ) : null;

    return {
      title,
      content: tabContent,
    };
  });

  return <TabsTemplate tabs={renderedTabs} />;
}
