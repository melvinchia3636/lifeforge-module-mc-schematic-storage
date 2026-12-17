export type EndpointSchematicsRemove_OutputNO_CONTENT = void;

export interface Contract {
  schematics: {
    accessShared: EndpointSchematicsAccessShared;
    create: EndpointSchematicsCreate;
    createShare: EndpointSchematicsCreateShare;
    getShare: EndpointSchematicsGetShare;
    list: EndpointSchematicsList;
    remove: EndpointSchematicsRemove;
    revokeShare: EndpointSchematicsRevokeShare;
    setCheckedMaterial: EndpointSchematicsSetCheckedMaterial;
    syncShared: EndpointSchematicsSyncShared;
    toggleSharedMaterial: EndpointSchematicsToggleSharedMaterial;
    update: EndpointSchematicsUpdate;
  };
}
export interface EndpointSchematicsAccessShared {
  method: "post";
  input: {
    body?: EndpointSchematicsAccessShared_InputBody;
  };
  output: {
    OK: EndpointSchematicsAccessShared_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsAccessShared_InputBody {
  token: string;
  password: string;
}
export interface EndpointSchematicsAccessShared_OutputOK {
  name: string;
  materials: {
    id: string;
    count: number;
  }[];
  checkedMaterials: string[];
}
export interface EndpointSchematicsCreate {
  method: "post";
  input: {
    body?: EndpointSchematicsCreate_InputBody;
  };
  output: {
    CREATED: EndpointSchematicsCreate_OutputCREATED;
  };
  media: {file: {optional: false}};
}
export interface EndpointSchematicsCreate_InputBody {
  name: string;
  rotation: number;
}
export interface EndpointSchematicsCreate_OutputCREATED {
  id: string;
  name: string;
  format: string;
  file: string;
  preview: string;
  rotation: number;
  preview_width: number;
  preview_height: number;
  size_x: number;
  size_y: number;
  size_z: number;
  block_count: number;
  material_types: number;
  checked_materials:
    | (string | number | boolean | null)
    | {
        [k: string]: unknown;
      }
    | unknown[];
  file_size: number;
  created: string;
}
export interface EndpointSchematicsCreateShare {
  method: "post";
  input: {
    query?: EndpointSchematicsCreateShare_InputQuery;
    body?: EndpointSchematicsCreateShare_InputBody;
  };
  output: {
    OK: EndpointSchematicsCreateShare_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsCreateShare_InputQuery {
  id: string;
}
export interface EndpointSchematicsCreateShare_InputBody {
  password: string;
}
export interface EndpointSchematicsCreateShare_OutputOK {
  token: string;
}
export interface EndpointSchematicsGetShare {
  method: "get";
  input: {
    query?: EndpointSchematicsGetShare_InputQuery;
  };
  output: {
    OK: EndpointSchematicsGetShare_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsGetShare_InputQuery {
  id: string;
}
export interface EndpointSchematicsGetShare_OutputOK {
  token: string | null;
}
export interface EndpointSchematicsList {
  method: "get";
  input: {
    query?: EndpointSchematicsList_InputQuery;
  };
  output: {
    OK: EndpointSchematicsList_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsList_InputQuery {
  page: string;
  q?: string;
}
export interface EndpointSchematicsList_OutputOK {
  items: {
    id: string;
    name: string;
    format: string;
    file: string;
    preview: string;
    rotation: number;
    preview_width: number;
    preview_height: number;
    size_x: number;
    size_y: number;
    size_z: number;
    block_count: number;
    material_types: number;
    checked_materials:
      | (string | number | boolean | null)
      | {
          [k: string]: unknown;
        }
      | unknown[];
    file_size: number;
    created: string;
  }[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
}
export interface EndpointSchematicsRemove {
  method: "post";
  input: {
    query?: EndpointSchematicsRemove_InputQuery;
    body?: EndpointSchematicsRemove_InputBody;
  };
  output: {
    NO_CONTENT: EndpointSchematicsRemove_OutputNO_CONTENT;
  };
  media: null;
}
export interface EndpointSchematicsRemove_InputQuery {
  id: string;
}
export interface EndpointSchematicsRemove_InputBody {}
export interface EndpointSchematicsRevokeShare {
  method: "post";
  input: {
    query?: EndpointSchematicsRevokeShare_InputQuery;
    body?: EndpointSchematicsRevokeShare_InputBody;
  };
  output: {
    OK: EndpointSchematicsRevokeShare_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsRevokeShare_InputQuery {
  id: string;
}
export interface EndpointSchematicsRevokeShare_InputBody {}
export interface EndpointSchematicsRevokeShare_OutputOK {
  token: string | null;
}
export interface EndpointSchematicsSetCheckedMaterial {
  method: "post";
  input: {
    query?: EndpointSchematicsSetCheckedMaterial_InputQuery;
    body?: EndpointSchematicsSetCheckedMaterial_InputBody;
  };
  output: {
    OK: EndpointSchematicsSetCheckedMaterial_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsSetCheckedMaterial_InputQuery {
  id: string;
}
export interface EndpointSchematicsSetCheckedMaterial_InputBody {
  material: string;
  checked: boolean;
}
export interface EndpointSchematicsSetCheckedMaterial_OutputOK {
  id: string;
  name: string;
  format: string;
  file: string;
  preview: string;
  rotation: number;
  preview_width: number;
  preview_height: number;
  size_x: number;
  size_y: number;
  size_z: number;
  block_count: number;
  material_types: number;
  checked_materials:
    | (string | number | boolean | null)
    | {
        [k: string]: unknown;
      }
    | unknown[];
  file_size: number;
  created: string;
}
export interface EndpointSchematicsSyncShared {
  method: "post";
  input: {
    body?: EndpointSchematicsSyncShared_InputBody;
  };
  output: {
    OK: EndpointSchematicsSyncShared_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsSyncShared_InputBody {
  token: string;
  password: string;
}
export interface EndpointSchematicsSyncShared_OutputOK {
  checkedMaterials: string[];
}
export interface EndpointSchematicsToggleSharedMaterial {
  method: "post";
  input: {
    body?: EndpointSchematicsToggleSharedMaterial_InputBody;
  };
  output: {
    OK: EndpointSchematicsToggleSharedMaterial_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsToggleSharedMaterial_InputBody {
  token: string;
  password: string;
  material: string;
  checked: boolean;
}
export interface EndpointSchematicsToggleSharedMaterial_OutputOK {
  checkedMaterials: string[];
}
export interface EndpointSchematicsUpdate {
  method: "post";
  input: {
    query?: EndpointSchematicsUpdate_InputQuery;
    body?: EndpointSchematicsUpdate_InputBody;
  };
  output: {
    OK: EndpointSchematicsUpdate_OutputOK;
  };
  media: null;
}
export interface EndpointSchematicsUpdate_InputQuery {
  id: string;
}
export interface EndpointSchematicsUpdate_InputBody {
  name: string;
  rotation: number;
}
export interface EndpointSchematicsUpdate_OutputOK {
  id: string;
  name: string;
  format: string;
  file: string;
  preview: string;
  rotation: number;
  preview_width: number;
  preview_height: number;
  size_x: number;
  size_y: number;
  size_z: number;
  block_count: number;
  material_types: number;
  checked_materials:
    | (string | number | boolean | null)
    | {
        [k: string]: unknown;
      }
    | unknown[];
  file_size: number;
  created: string;
}
