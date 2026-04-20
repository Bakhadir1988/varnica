export type FormResponse = {
  form: {
    item_id: string;
    title: string;
    description?: string;
    captcha: string;
    agreement: string;
    manual_url: string;
    submit_text: string;
  };
  fields: FieldGroup;
};

export type FieldGroup = {
  __nogroup: {
    props: Record<string, FormFieldDefinition>;
  };
};

export enum FormFieldType {
  STRING = "STRING",
  PHONE = "PHONE",
  EMAIL = "EMAIL",
  TEXT = "TEXT",
  HIDDEN = "HIDDEN",
}

export type FormFieldDefinition = {
  prop_id: string;
  type: FormFieldType;
  tpl_key: string;
  title: string;
  required: string;
};
