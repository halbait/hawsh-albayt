var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// server/src/schema.ts
var exports_schema = {};
__export(exports_schema, {
  cartons: () => cartons,
  contactMessages: () => contactMessages,
  secretAttempts: () => secretAttempts,
  settings: () => settings,
  yards: () => yards
});

// server/hosted.ts
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { createHash, createSign, timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, renameSync, statSync, createReadStream } from "node:fs";
import { join, extname, normalize } from "node:path";

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/entity.js
var entityKind = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind = Symbol.for("drizzle:hasOwnEntityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/logger.js
class ConsoleLogWriter {
  static [entityKind] = "ConsoleLogWriter";
  write(message) {
    console.log(message);
  }
}

class DefaultLogger {
  static [entityKind] = "DefaultLogger";
  writer;
  constructor(config) {
    this.writer = config?.writer ?? new ConsoleLogWriter;
  }
  logQuery(query, params) {
    const stringifiedParams = params.map((p) => {
      try {
        return JSON.stringify(p);
      } catch {
        return String(p);
      }
    });
    const paramsStr = stringifiedParams.length ? ` -- params: [${stringifiedParams.join(", ")}]` : "";
    this.writer.write(`Query: ${query}${paramsStr}`);
  }
}

class NoopLogger {
  static [entityKind] = "NoopLogger";
  logQuery() {}
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/table.utils.js
var TableName = Symbol.for("drizzle:Name");

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/table.js
var Schema = Symbol.for("drizzle:Schema");
var Columns = Symbol.for("drizzle:Columns");
var ExtraConfigColumns = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = Symbol.for("drizzle:OriginalName");
var BaseName = Symbol.for("drizzle:BaseName");
var IsAlias = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = Symbol.for("drizzle:IsDrizzleTable");

class Table {
  static [entityKind] = "Table";
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  [TableName];
  [OriginalName];
  [Schema];
  [Columns];
  [ExtraConfigColumns];
  [BaseName];
  [IsAlias] = false;
  [IsDrizzleTable] = true;
  [ExtraConfigBuilder] = undefined;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
}
function getTableName(table) {
  return table[TableName];
}
function getTableUniqueName(table) {
  return `${table[Schema] ?? "public"}.${table[TableName]}`;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/column.js
class Column {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/column-builder.js
class ColumnBuilder {
  static [entityKind] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: undefined,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: undefined,
      uniqueType: undefined,
      dataType,
      columnType,
      generated: undefined
    };
  }
  $type() {
    return this;
  }
  notNull() {
    this.config.notNull = true;
    return this;
  }
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/tracing-utils.js
function iife(fn, ...args) {
  return fn(...args);
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/subquery.js
class Subquery {
  static [entityKind] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}

class WithSubquery extends Subquery {
  static [entityKind] = "WithSubquery";
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/version.js
var version = "0.45.2";

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version);
    }
    return iife((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel, rawTracer);
  }
};

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/view-common.js
var ViewBaseConfig = Symbol.for("drizzle:ViewBaseConfig");

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sql/sql.js
function isSQLWrapper(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk {
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
}

class SQL {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table.Symbol.Name] : schemaName + "." + chunk[Table.Symbol.Name]);
      }
    }
  }
  static [entityKind] = "SQL";
  decoder = noopDecoder;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is(chunk, SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === undefined ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, SQL.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name {
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder = {
  mapFromDriverValue: (value) => value
};
var noopEncoder = {
  mapToDriverValue: (value) => value
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};

class Param {
  constructor(value, encoder = noopEncoder) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL([new StringChunk(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param(value, encoder);
  }
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));

class Placeholder {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
}
function fillPlaceholders(params, values) {
  return params.map((p) => {
    if (is(p, Placeholder)) {
      if (!(p.name in values)) {
        throw new Error(`No value for placeholder "${p.name}" was provided`);
      }
      return values[p.name];
    }
    if (is(p, Param) && is(p.value, Placeholder)) {
      if (!(p.value.name in values)) {
        throw new Error(`No value for placeholder "${p.value.name}" was provided`);
      }
      return p.encoder.mapToDriverValue(values[p.value.name]);
    }
    return p;
  });
}
var IsDrizzleView = Symbol.for("drizzle:IsDrizzleView");

class View {
  static [entityKind] = "View";
  [ViewBaseConfig];
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
}
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/utils.js
function mapResultRow(columns, row, joinsNotNullableMap) {
  const nullifyMap = {};
  const result = columns.reduce((result2, { path, field }, columnIndex) => {
    let decoder;
    if (is(field, Column)) {
      decoder = field;
    } else if (is(field, SQL)) {
      decoder = field.decoder;
    } else if (is(field, Subquery)) {
      decoder = field._.sql.decoder;
    } else {
      decoder = field.sql.decoder;
    }
    let node = result2;
    for (const [pathChunkIndex, pathChunk] of path.entries()) {
      if (pathChunkIndex < path.length - 1) {
        if (!(pathChunk in node)) {
          node[pathChunk] = {};
        }
        node = node[pathChunk];
      } else {
        const rawValue = row[columnIndex];
        const value = node[pathChunk] = rawValue === null ? null : decoder.mapFromDriverValue(rawValue);
        if (joinsNotNullableMap && is(field, Column) && path.length === 2) {
          const objectName = path[0];
          if (!(objectName in nullifyMap)) {
            nullifyMap[objectName] = value === null ? getTableName(field.table) : false;
          } else if (typeof nullifyMap[objectName] === "string" && nullifyMap[objectName] !== getTableName(field.table)) {
            nullifyMap[objectName] = false;
          }
        }
      }
    }
    return result2;
  }, {});
  if (joinsNotNullableMap && Object.keys(nullifyMap).length > 0) {
    for (const [objectName, tableName] of Object.entries(nullifyMap)) {
      if (typeof tableName === "string" && !joinsNotNullableMap[tableName]) {
        result[objectName] = null;
      }
    }
  }
  return result;
}
function orderSelectedFields(fields, pathPrefix) {
  return Object.entries(fields).reduce((result, [name, field]) => {
    if (typeof name !== "string") {
      return result;
    }
    const newPath = pathPrefix ? [...pathPrefix, name] : [name];
    if (is(field, Column) || is(field, SQL) || is(field, SQL.Aliased) || is(field, Subquery)) {
      result.push({ path: newPath, field });
    } else if (is(field, Table)) {
      result.push(...orderSelectedFields(field[Table.Symbol.Columns], newPath));
    } else {
      result.push(...orderSelectedFields(field, newPath));
    }
    return result;
  }, []);
}
function haveSameKeys(left, right) {
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  if (leftKeys.length !== rightKeys.length) {
    return false;
  }
  for (const [index, key] of leftKeys.entries()) {
    if (key !== rightKeys[index]) {
      return false;
    }
  }
  return true;
}
function mapUpdateSet(table, values) {
  const entries = Object.entries(values).filter(([, value]) => value !== undefined).map(([key, value]) => {
    if (is(value, SQL) || is(value, Column)) {
      return [key, value];
    } else {
      return [key, new Param(value, table[Table.Symbol.Columns][key])];
    }
  });
  if (entries.length === 0) {
    throw new Error("No values to set");
  }
  return Object.fromEntries(entries);
}
function applyMixins(baseClass, extendedClasses) {
  for (const extendedClass of extendedClasses) {
    for (const name of Object.getOwnPropertyNames(extendedClass.prototype)) {
      if (name === "constructor")
        continue;
      Object.defineProperty(baseClass.prototype, name, Object.getOwnPropertyDescriptor(extendedClass.prototype, name) || /* @__PURE__ */ Object.create(null));
    }
  }
}
function getTableColumns(table) {
  return table[Table.Symbol.Columns];
}
function getTableLikeName(table) {
  return is(table, Subquery) ? table._.alias : is(table, View) ? table[ViewBaseConfig].name : is(table, SQL) ? undefined : table[Table.Symbol.IsAlias] ? table[Table.Symbol.Name] : table[Table.Symbol.BaseName];
}
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder;

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/pg-core/table.js
var InlineForeignKeys = Symbol.for("drizzle:PgInlineForeignKeys");
var EnableRLS = Symbol.for("drizzle:EnableRLS");

class PgTable extends Table {
  static [entityKind] = "PgTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys,
    EnableRLS
  });
  [InlineForeignKeys] = [];
  [EnableRLS] = false;
  [Table.Symbol.ExtraConfigBuilder] = undefined;
  [Table.Symbol.ExtraConfigColumns] = {};
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/pg-core/primary-keys.js
class PrimaryKeyBuilder {
  static [entityKind] = "PgPrimaryKeyBuilder";
  columns;
  name;
  constructor(columns, name) {
    this.columns = columns;
    this.name = name;
  }
  build(table) {
    return new PrimaryKey(table, this.columns, this.name);
  }
}

class PrimaryKey {
  constructor(table, columns, name) {
    this.table = table;
    this.columns = columns;
    this.name = name;
  }
  static [entityKind] = "PgPrimaryKey";
  columns;
  name;
  getName() {
    return this.name ?? `${this.table[PgTable.Symbol.Name]}_${this.columns.map((column) => column.name).join("_")}_pk`;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sql/expressions/conditions.js
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
var eq = (left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
};
var ne = (left, right) => {
  return sql`${left} <> ${bindIfParam(right, left)}`;
};
function and(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" and ")),
    new StringChunk(")")
  ]);
}
function or(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" or ")),
    new StringChunk(")")
  ]);
}
function not(condition) {
  return sql`not ${condition}`;
}
var gt = (left, right) => {
  return sql`${left} > ${bindIfParam(right, left)}`;
};
var gte = (left, right) => {
  return sql`${left} >= ${bindIfParam(right, left)}`;
};
var lt = (left, right) => {
  return sql`${left} < ${bindIfParam(right, left)}`;
};
var lte = (left, right) => {
  return sql`${left} <= ${bindIfParam(right, left)}`;
};
function inArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`false`;
    }
    return sql`${column} in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} in ${bindIfParam(values, column)}`;
}
function notInArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`true`;
    }
    return sql`${column} not in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} not in ${bindIfParam(values, column)}`;
}
function isNull(value) {
  return sql`${value} is null`;
}
function isNotNull(value) {
  return sql`${value} is not null`;
}
function exists(subquery) {
  return sql`exists ${subquery}`;
}
function notExists(subquery) {
  return sql`not exists ${subquery}`;
}
function between(column, min, max) {
  return sql`${column} between ${bindIfParam(min, column)} and ${bindIfParam(max, column)}`;
}
function notBetween(column, min, max) {
  return sql`${column} not between ${bindIfParam(min, column)} and ${bindIfParam(max, column)}`;
}
function like(column, value) {
  return sql`${column} like ${value}`;
}
function notLike(column, value) {
  return sql`${column} not like ${value}`;
}
function ilike(column, value) {
  return sql`${column} ilike ${value}`;
}
function notIlike(column, value) {
  return sql`${column} not ilike ${value}`;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sql/expressions/select.js
function asc(column) {
  return sql`${column} asc`;
}
function desc(column) {
  return sql`${column} desc`;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/relations.js
class Relation {
  constructor(sourceTable, referencedTable, relationName) {
    this.sourceTable = sourceTable;
    this.referencedTable = referencedTable;
    this.relationName = relationName;
    this.referencedTableName = referencedTable[Table.Symbol.Name];
  }
  static [entityKind] = "Relation";
  referencedTableName;
  fieldName;
}

class Relations {
  constructor(table, config) {
    this.table = table;
    this.config = config;
  }
  static [entityKind] = "Relations";
}

class One extends Relation {
  constructor(sourceTable, referencedTable, config, isNullable) {
    super(sourceTable, referencedTable, config?.relationName);
    this.config = config;
    this.isNullable = isNullable;
  }
  static [entityKind] = "One";
  withFieldName(fieldName) {
    const relation = new One(this.sourceTable, this.referencedTable, this.config, this.isNullable);
    relation.fieldName = fieldName;
    return relation;
  }
}

class Many extends Relation {
  constructor(sourceTable, referencedTable, config) {
    super(sourceTable, referencedTable, config?.relationName);
    this.config = config;
  }
  static [entityKind] = "Many";
  withFieldName(fieldName) {
    const relation = new Many(this.sourceTable, this.referencedTable, this.config);
    relation.fieldName = fieldName;
    return relation;
  }
}
function getOperators() {
  return {
    and,
    between,
    eq,
    exists,
    gt,
    gte,
    ilike,
    inArray,
    isNull,
    isNotNull,
    like,
    lt,
    lte,
    ne,
    not,
    notBetween,
    notExists,
    notLike,
    notIlike,
    notInArray,
    or,
    sql
  };
}
function getOrderByOperators() {
  return {
    sql,
    asc,
    desc
  };
}
function extractTablesRelationalConfig(schema, configHelpers) {
  if (Object.keys(schema).length === 1 && "default" in schema && !is(schema["default"], Table)) {
    schema = schema["default"];
  }
  const tableNamesMap = {};
  const relationsBuffer = {};
  const tablesConfig = {};
  for (const [key, value] of Object.entries(schema)) {
    if (is(value, Table)) {
      const dbName = getTableUniqueName(value);
      const bufferedRelations = relationsBuffer[dbName];
      tableNamesMap[dbName] = key;
      tablesConfig[key] = {
        tsName: key,
        dbName: value[Table.Symbol.Name],
        schema: value[Table.Symbol.Schema],
        columns: value[Table.Symbol.Columns],
        relations: bufferedRelations?.relations ?? {},
        primaryKey: bufferedRelations?.primaryKey ?? []
      };
      for (const column of Object.values(value[Table.Symbol.Columns])) {
        if (column.primary) {
          tablesConfig[key].primaryKey.push(column);
        }
      }
      const extraConfig = value[Table.Symbol.ExtraConfigBuilder]?.(value[Table.Symbol.ExtraConfigColumns]);
      if (extraConfig) {
        for (const configEntry of Object.values(extraConfig)) {
          if (is(configEntry, PrimaryKeyBuilder)) {
            tablesConfig[key].primaryKey.push(...configEntry.columns);
          }
        }
      }
    } else if (is(value, Relations)) {
      const dbName = getTableUniqueName(value.table);
      const tableName = tableNamesMap[dbName];
      const relations2 = value.config(configHelpers(value.table));
      let primaryKey;
      for (const [relationName, relation] of Object.entries(relations2)) {
        if (tableName) {
          const tableConfig = tablesConfig[tableName];
          tableConfig.relations[relationName] = relation;
          if (primaryKey) {
            tableConfig.primaryKey.push(...primaryKey);
          }
        } else {
          if (!(dbName in relationsBuffer)) {
            relationsBuffer[dbName] = {
              relations: {},
              primaryKey
            };
          }
          relationsBuffer[dbName].relations[relationName] = relation;
        }
      }
    }
  }
  return { tables: tablesConfig, tableNamesMap };
}
function createOne(sourceTable) {
  return function one(table, config) {
    return new One(sourceTable, table, config, config?.fields.reduce((res, f) => res && f.notNull, true) ?? false);
  };
}
function createMany(sourceTable) {
  return function many(referencedTable, config) {
    return new Many(sourceTable, referencedTable, config);
  };
}
function normalizeRelation(schema, tableNamesMap, relation) {
  if (is(relation, One) && relation.config) {
    return {
      fields: relation.config.fields,
      references: relation.config.references
    };
  }
  const referencedTableTsName = tableNamesMap[getTableUniqueName(relation.referencedTable)];
  if (!referencedTableTsName) {
    throw new Error(`Table "${relation.referencedTable[Table.Symbol.Name]}" not found in schema`);
  }
  const referencedTableConfig = schema[referencedTableTsName];
  if (!referencedTableConfig) {
    throw new Error(`Table "${referencedTableTsName}" not found in schema`);
  }
  const sourceTable = relation.sourceTable;
  const sourceTableTsName = tableNamesMap[getTableUniqueName(sourceTable)];
  if (!sourceTableTsName) {
    throw new Error(`Table "${sourceTable[Table.Symbol.Name]}" not found in schema`);
  }
  const reverseRelations = [];
  for (const referencedTableRelation of Object.values(referencedTableConfig.relations)) {
    if (relation.relationName && relation !== referencedTableRelation && referencedTableRelation.relationName === relation.relationName || !relation.relationName && referencedTableRelation.referencedTable === relation.sourceTable) {
      reverseRelations.push(referencedTableRelation);
    }
  }
  if (reverseRelations.length > 1) {
    throw relation.relationName ? new Error(`There are multiple relations with name "${relation.relationName}" in table "${referencedTableTsName}"`) : new Error(`There are multiple relations between "${referencedTableTsName}" and "${relation.sourceTable[Table.Symbol.Name]}". Please specify relation name`);
  }
  if (reverseRelations[0] && is(reverseRelations[0], One) && reverseRelations[0].config) {
    return {
      fields: reverseRelations[0].config.references,
      references: reverseRelations[0].config.fields
    };
  }
  throw new Error(`There is not enough information to infer relation "${sourceTableTsName}.${relation.fieldName}"`);
}
function createTableRelationsHelpers(sourceTable) {
  return {
    one: createOne(sourceTable),
    many: createMany(sourceTable)
  };
}
function mapRelationalRow(tablesConfig, tableConfig, row, buildQueryResultSelection, mapColumnValue = (value) => value) {
  const result = {};
  for (const [
    selectionItemIndex,
    selectionItem
  ] of buildQueryResultSelection.entries()) {
    if (selectionItem.isJson) {
      const relation = tableConfig.relations[selectionItem.tsKey];
      const rawSubRows = row[selectionItemIndex];
      const subRows = typeof rawSubRows === "string" ? JSON.parse(rawSubRows) : rawSubRows;
      result[selectionItem.tsKey] = is(relation, One) ? subRows && mapRelationalRow(tablesConfig, tablesConfig[selectionItem.relationTableTsKey], subRows, selectionItem.selection, mapColumnValue) : subRows.map((subRow) => mapRelationalRow(tablesConfig, tablesConfig[selectionItem.relationTableTsKey], subRow, selectionItem.selection, mapColumnValue));
    } else {
      const value = mapColumnValue(row[selectionItemIndex]);
      const field = selectionItem.field;
      let decoder;
      if (is(field, Column)) {
        decoder = field;
      } else if (is(field, SQL)) {
        decoder = field.decoder;
      } else {
        decoder = field.sql.decoder;
      }
      result[selectionItem.tsKey] = value === null ? null : decoder.mapFromDriverValue(value);
    }
  }
  return result;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/alias.js
class ColumnAliasProxyHandler {
  constructor(table) {
    this.table = table;
  }
  static [entityKind] = "ColumnAliasProxyHandler";
  get(columnObj, prop) {
    if (prop === "table") {
      return this.table;
    }
    return columnObj[prop];
  }
}

class TableAliasProxyHandler {
  constructor(alias, replaceOriginalName) {
    this.alias = alias;
    this.replaceOriginalName = replaceOriginalName;
  }
  static [entityKind] = "TableAliasProxyHandler";
  get(target, prop) {
    if (prop === Table.Symbol.IsAlias) {
      return true;
    }
    if (prop === Table.Symbol.Name) {
      return this.alias;
    }
    if (this.replaceOriginalName && prop === Table.Symbol.OriginalName) {
      return this.alias;
    }
    if (prop === ViewBaseConfig) {
      return {
        ...target[ViewBaseConfig],
        name: this.alias,
        isAlias: true
      };
    }
    if (prop === Table.Symbol.Columns) {
      const columns = target[Table.Symbol.Columns];
      if (!columns) {
        return columns;
      }
      const proxiedColumns = {};
      Object.keys(columns).map((key) => {
        proxiedColumns[key] = new Proxy(columns[key], new ColumnAliasProxyHandler(new Proxy(target, this)));
      });
      return proxiedColumns;
    }
    const value = target[prop];
    if (is(value, Column)) {
      return new Proxy(value, new ColumnAliasProxyHandler(new Proxy(target, this)));
    }
    return value;
  }
}
function aliasedTable(table, tableAlias) {
  return new Proxy(table, new TableAliasProxyHandler(tableAlias, false));
}
function aliasedTableColumn(column, tableAlias) {
  return new Proxy(column, new ColumnAliasProxyHandler(new Proxy(column.table, new TableAliasProxyHandler(tableAlias, false))));
}
function mapColumnsInAliasedSQLToAlias(query, alias) {
  return new SQL.Aliased(mapColumnsInSQLToAlias(query.sql, alias), query.fieldAlias);
}
function mapColumnsInSQLToAlias(query, alias) {
  return sql.join(query.queryChunks.map((c) => {
    if (is(c, Column)) {
      return aliasedTableColumn(c, alias);
    }
    if (is(c, SQL)) {
      return mapColumnsInSQLToAlias(c, alias);
    }
    if (is(c, SQL.Aliased)) {
      return mapColumnsInAliasedSQLToAlias(c, alias);
    }
    return c;
  }));
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/selection-proxy.js
class SelectionProxyHandler {
  static [entityKind] = "SelectionProxyHandler";
  config;
  constructor(config) {
    this.config = { ...config };
  }
  get(subquery, prop) {
    if (prop === "_") {
      return {
        ...subquery["_"],
        selectedFields: new Proxy(subquery._.selectedFields, this)
      };
    }
    if (prop === ViewBaseConfig) {
      return {
        ...subquery[ViewBaseConfig],
        selectedFields: new Proxy(subquery[ViewBaseConfig].selectedFields, this)
      };
    }
    if (typeof prop === "symbol") {
      return subquery[prop];
    }
    const columns = is(subquery, Subquery) ? subquery._.selectedFields : is(subquery, View) ? subquery[ViewBaseConfig].selectedFields : subquery;
    const value = columns[prop];
    if (is(value, SQL.Aliased)) {
      if (this.config.sqlAliasedBehavior === "sql" && !value.isSelectionField) {
        return value.sql;
      }
      const newValue = value.clone();
      newValue.isSelectionField = true;
      return newValue;
    }
    if (is(value, SQL)) {
      if (this.config.sqlBehavior === "sql") {
        return value;
      }
      throw new Error(`You tried to reference "${prop}" field from a subquery, which is a raw SQL field, but it doesn't have an alias declared. Please add an alias to the field using ".as('alias')" method.`);
    }
    if (is(value, Column)) {
      if (this.config.alias) {
        return new Proxy(value, new ColumnAliasProxyHandler(new Proxy(value.table, new TableAliasProxyHandler(this.config.alias, this.config.replaceOriginalName ?? false))));
      }
      return value;
    }
    if (typeof value !== "object" || value === null) {
      return value;
    }
    return new Proxy(value, new SelectionProxyHandler(this.config));
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/query-promise.js
class QueryPromise {
  static [entityKind] = "QueryPromise";
  [Symbol.toStringTag] = "QueryPromise";
  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
  finally(onFinally) {
    return this.then((value) => {
      onFinally?.();
      return value;
    }, (reason) => {
      onFinally?.();
      throw reason;
    });
  }
  then(onFulfilled, onRejected) {
    return this.execute().then(onFulfilled, onRejected);
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/foreign-keys.js
class ForeignKeyBuilder {
  static [entityKind] = "SQLiteForeignKeyBuilder";
  reference;
  _onUpdate;
  _onDelete;
  constructor(config, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  build(table) {
    return new ForeignKey(table, this);
  }
}

class ForeignKey {
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/unique-constraint.js
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/common.js
class SQLiteColumnBuilder extends ColumnBuilder {
  static [entityKind] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref, actions = {}) {
    this.foreignKeyConfigs.push({ ref, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config) {
    this.config.generated = {
      as,
      type: "always",
      mode: config?.mode ?? "virtual"
    };
    return this;
  }
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref, actions }) => {
      return ((ref2, actions2) => {
        const builder = new ForeignKeyBuilder(() => {
          const foreignColumn = ref2();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref, actions);
    });
  }
}

class SQLiteColumn extends Column {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/blob.js
class SQLiteBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
}

class SQLiteBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return BigInt(buf.toString("utf8"));
    }
    return BigInt(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
}

class SQLiteBlobJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  build(table) {
    return new SQLiteBlobJson(table, this.config);
  }
}

class SQLiteBlobJson extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return JSON.parse(buf.toString("utf8"));
    }
    return JSON.parse(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
}

class SQLiteBlobBufferBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
}

class SQLiteBlobBuffer extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobBuffer";
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return value;
    }
    return Buffer.from(value);
  }
  getSQLType() {
    return "blob";
  }
}
function blob(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/custom.js
class SQLiteCustomColumnBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  build(table) {
    return new SQLiteCustomColumn(table, this.config);
  }
}

class SQLiteCustomColumn extends SQLiteColumn {
  static [entityKind] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config) {
    super(table, config);
    this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
    this.mapTo = config.customTypeParams.toDriver;
    this.mapFrom = config.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
}
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(name, config, customTypeParams);
  };
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/integer.js
class SQLiteBaseIntegerBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config) {
    if (config?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
}

class SQLiteBaseInteger extends SQLiteColumn {
  static [entityKind] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
}

class SQLiteIntegerBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(table, this.config);
  }
}

class SQLiteInteger extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteInteger";
}

class SQLiteTimestampBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  defaultNow() {
    return this.default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(table, this.config);
  }
}

class SQLiteTimestamp extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1000);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1000);
    }
    return unix;
  }
}

class SQLiteBooleanBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(table, this.config);
  }
}

class SQLiteBoolean extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
}
function integer(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "timestamp" || config?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config.mode);
  }
  if (config?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config.mode);
  }
  return new SQLiteIntegerBuilder(name);
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/numeric.js
class SQLiteNumericBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  build(table) {
    return new SQLiteNumeric(table, this.config);
  }
}

class SQLiteNumeric extends SQLiteColumn {
  static [entityKind] = "SQLiteNumeric";
  mapFromDriverValue(value) {
    if (typeof value === "string")
      return value;
    return String(value);
  }
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericNumberBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericNumberBuilder";
  constructor(name) {
    super(name, "number", "SQLiteNumericNumber");
  }
  build(table) {
    return new SQLiteNumericNumber(table, this.config);
  }
}

class SQLiteNumericNumber extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericNumber";
  mapFromDriverValue(value) {
    if (typeof value === "number")
      return value;
    return Number(value);
  }
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteNumericBigInt");
  }
  build(table) {
    return new SQLiteNumericBigInt(table, this.config);
  }
}

class SQLiteNumericBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericBigInt";
  mapFromDriverValue = BigInt;
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}
function numeric(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  const mode = config?.mode;
  return mode === "number" ? new SQLiteNumericNumberBuilder(name) : mode === "bigint" ? new SQLiteNumericBigIntBuilder(name) : new SQLiteNumericBuilder(name);
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/real.js
class SQLiteRealBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  build(table) {
    return new SQLiteReal(table, this.config);
  }
}

class SQLiteReal extends SQLiteColumn {
  static [entityKind] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
}
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/text.js
class SQLiteTextBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextBuilder";
  constructor(name, config) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config.enum;
    this.config.length = config.length;
  }
  build(table) {
    return new SQLiteText(table, this.config);
  }
}

class SQLiteText extends SQLiteColumn {
  static [entityKind] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config) {
    super(table, config);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
}

class SQLiteTextJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  build(table) {
    return new SQLiteTextJson(table, this.config);
  }
}

class SQLiteTextJson extends SQLiteColumn {
  static [entityKind] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
}
function text(a, b = {}) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config);
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/columns/all.js
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer,
    numeric,
    real,
    text
  };
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys2 = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable extends Table {
  static [entityKind] = "SQLiteTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys: InlineForeignKeys2
  });
  [Table.Symbol.Columns];
  [InlineForeignKeys2] = [];
  [Table.Symbol.ExtraConfigBuilder] = undefined;
}
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
    const colBuilder = colBuilderBase;
    colBuilder.setName(name2);
    const column = colBuilder.build(rawTable);
    rawTable[InlineForeignKeys2].push(...colBuilder.buildForeignKeys(column, rawTable));
    return [name2, column];
  }));
  const table = Object.assign(rawTable, builtColumns);
  table[Table.Symbol.Columns] = builtColumns;
  table[Table.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
var sqliteTable = (name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
};

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/utils.js
function extractUsedTable(table) {
  if (is(table, SQLiteTable)) {
    return [`${table[Table.Symbol.BaseName]}`];
  }
  if (is(table, Subquery)) {
    return table._.usedTables ?? [];
  }
  if (is(table, SQL)) {
    return table.usedTables ?? [];
  }
  return [];
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/delete.js
class SQLiteDeleteBase extends QueryPromise {
  constructor(table, session, dialect, withList) {
    super();
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.config = { table, withList };
  }
  static [entityKind] = "SQLiteDelete";
  config;
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  getSQL() {
    return this.dialect.buildDeleteQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "delete",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute(placeholderValues) {
    return this._prepare().execute(placeholderValues);
  }
  $dynamic() {
    return this;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/casing.js
function toSnakeCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.map((word) => word.toLowerCase()).join("_");
}
function toCamelCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.reduce((acc, word, i) => {
    const formattedWord = i === 0 ? word.toLowerCase() : `${word[0].toUpperCase()}${word.slice(1)}`;
    return acc + formattedWord;
  }, "");
}
function noopCase(input) {
  return input;
}

class CasingCache {
  static [entityKind] = "CasingCache";
  cache = {};
  cachedTables = {};
  convert;
  constructor(casing) {
    this.convert = casing === "snake_case" ? toSnakeCase : casing === "camelCase" ? toCamelCase : noopCase;
  }
  getColumnCasing(column) {
    if (!column.keyAsName)
      return column.name;
    const schema = column.table[Table.Symbol.Schema] ?? "public";
    const tableName = column.table[Table.Symbol.OriginalName];
    const key = `${schema}.${tableName}.${column.name}`;
    if (!this.cache[key]) {
      this.cacheTable(column.table);
    }
    return this.cache[key];
  }
  cacheTable(table) {
    const schema = table[Table.Symbol.Schema] ?? "public";
    const tableName = table[Table.Symbol.OriginalName];
    const tableKey = `${schema}.${tableName}`;
    if (!this.cachedTables[tableKey]) {
      for (const column of Object.values(table[Table.Symbol.Columns])) {
        const columnKey = `${tableKey}.${column.name}`;
        this.cache[columnKey] = this.convert(column.name);
      }
      this.cachedTables[tableKey] = true;
    }
  }
  clearCache() {
    this.cache = {};
    this.cachedTables = {};
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/errors.js
class DrizzleError extends Error {
  static [entityKind] = "DrizzleError";
  constructor({ message, cause }) {
    super(message);
    this.name = "DrizzleError";
    this.cause = cause;
  }
}

class DrizzleQueryError extends Error {
  constructor(query, params, cause) {
    super(`Failed query: ${query}
params: ${params}`);
    this.query = query;
    this.params = params;
    this.cause = cause;
    Error.captureStackTrace(this, DrizzleQueryError);
    if (cause)
      this.cause = cause;
  }
}

class TransactionRollbackError extends DrizzleError {
  static [entityKind] = "TransactionRollbackError";
  constructor() {
    super({ message: "Rollback" });
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/view-base.js
class SQLiteViewBase extends View {
  static [entityKind] = "SQLiteViewBase";
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/dialect.js
class SQLiteDialect {
  static [entityKind] = "SQLiteDialect";
  casing;
  constructor(config) {
    this.casing = new CasingCache(config?.casing);
  }
  escapeName(name) {
    return `"${name.replace(/"/g, '""')}"`;
  }
  escapeParam(_num) {
    return "?";
  }
  escapeString(str) {
    return `'${str.replace(/'/g, "''")}'`;
  }
  buildWithCTE(queries) {
    if (!queries?.length)
      return;
    const withSqlChunks = [sql`with `];
    for (const [i, w] of queries.entries()) {
      withSqlChunks.push(sql`${sql.identifier(w._.alias)} as (${w._.sql})`);
      if (i < queries.length - 1) {
        withSqlChunks.push(sql`, `);
      }
    }
    withSqlChunks.push(sql` `);
    return sql.join(withSqlChunks);
  }
  buildDeleteQuery({
    table,
    where,
    returning,
    withList,
    limit,
    orderBy
  }) {
    const withSql = this.buildWithCTE(withList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const whereSql = where ? sql` where ${where}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}delete from ${table}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  buildUpdateSet(table, set) {
    const tableColumns = table[Table.Symbol.Columns];
    const columnNames = Object.keys(tableColumns).filter((colName) => set[colName] !== undefined || tableColumns[colName]?.onUpdateFn !== undefined);
    const setSize = columnNames.length;
    return sql.join(columnNames.flatMap((colName, i) => {
      const col = tableColumns[colName];
      const onUpdateFnResult = col.onUpdateFn?.();
      const value = set[colName] ?? (is(onUpdateFnResult, SQL) ? onUpdateFnResult : sql.param(onUpdateFnResult, col));
      const res = sql`${sql.identifier(this.casing.getColumnCasing(col))} = ${value}`;
      if (i < setSize - 1) {
        return [res, sql.raw(", ")];
      }
      return [res];
    }));
  }
  buildUpdateQuery({
    table,
    set,
    where,
    returning,
    withList,
    joins,
    from,
    limit,
    orderBy
  }) {
    const withSql = this.buildWithCTE(withList);
    const setSql = this.buildUpdateSet(table, set);
    const fromSql = from && sql.join([sql.raw(" from "), this.buildFromTable(from)]);
    const joinsSql = this.buildJoins(joins);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const whereSql = where ? sql` where ${where}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}update ${table} set ${setSql}${fromSql}${joinsSql}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  buildSelection(fields, { isSingleTable = false } = {}) {
    const columnsLen = fields.length;
    const chunks = fields.flatMap(({ field }, i) => {
      const chunk = [];
      if (is(field, SQL.Aliased) && field.isSelectionField) {
        chunk.push(sql.identifier(field.fieldAlias));
      } else if (is(field, SQL.Aliased) || is(field, SQL)) {
        const query = is(field, SQL.Aliased) ? field.sql : field;
        if (isSingleTable) {
          chunk.push(new SQL(query.queryChunks.map((c) => {
            if (is(c, Column)) {
              return sql.identifier(this.casing.getColumnCasing(c));
            }
            return c;
          })));
        } else {
          chunk.push(query);
        }
        if (is(field, SQL.Aliased)) {
          chunk.push(sql` as ${sql.identifier(field.fieldAlias)}`);
        }
      } else if (is(field, Column)) {
        const tableName = field.table[Table.Symbol.Name];
        if (field.columnType === "SQLiteNumericBigInt") {
          if (isSingleTable) {
            chunk.push(sql`cast(${sql.identifier(this.casing.getColumnCasing(field))} as text)`);
          } else {
            chunk.push(sql`cast(${sql.identifier(tableName)}.${sql.identifier(this.casing.getColumnCasing(field))} as text)`);
          }
        } else {
          if (isSingleTable) {
            chunk.push(sql.identifier(this.casing.getColumnCasing(field)));
          } else {
            chunk.push(sql`${sql.identifier(tableName)}.${sql.identifier(this.casing.getColumnCasing(field))}`);
          }
        }
      } else if (is(field, Subquery)) {
        const entries = Object.entries(field._.selectedFields);
        if (entries.length === 1) {
          const entry = entries[0][1];
          const fieldDecoder = is(entry, SQL) ? entry.decoder : is(entry, Column) ? { mapFromDriverValue: (v) => entry.mapFromDriverValue(v) } : entry.sql.decoder;
          if (fieldDecoder)
            field._.sql.decoder = fieldDecoder;
        }
        chunk.push(field);
      }
      if (i < columnsLen - 1) {
        chunk.push(sql`, `);
      }
      return chunk;
    });
    return sql.join(chunks);
  }
  buildJoins(joins) {
    if (!joins || joins.length === 0) {
      return;
    }
    const joinsArray = [];
    if (joins) {
      for (const [index, joinMeta] of joins.entries()) {
        if (index === 0) {
          joinsArray.push(sql` `);
        }
        const table = joinMeta.table;
        const onSql = joinMeta.on ? sql` on ${joinMeta.on}` : undefined;
        if (is(table, SQLiteTable)) {
          const tableName = table[SQLiteTable.Symbol.Name];
          const tableSchema = table[SQLiteTable.Symbol.Schema];
          const origTableName = table[SQLiteTable.Symbol.OriginalName];
          const alias = tableName === origTableName ? undefined : joinMeta.alias;
          joinsArray.push(sql`${sql.raw(joinMeta.joinType)} join ${tableSchema ? sql`${sql.identifier(tableSchema)}.` : undefined}${sql.identifier(origTableName)}${alias && sql` ${sql.identifier(alias)}`}${onSql}`);
        } else {
          joinsArray.push(sql`${sql.raw(joinMeta.joinType)} join ${table}${onSql}`);
        }
        if (index < joins.length - 1) {
          joinsArray.push(sql` `);
        }
      }
    }
    return sql.join(joinsArray);
  }
  buildLimit(limit) {
    return typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : undefined;
  }
  buildOrderBy(orderBy) {
    const orderByList = [];
    if (orderBy) {
      for (const [index, orderByValue] of orderBy.entries()) {
        orderByList.push(orderByValue);
        if (index < orderBy.length - 1) {
          orderByList.push(sql`, `);
        }
      }
    }
    return orderByList.length > 0 ? sql` order by ${sql.join(orderByList)}` : undefined;
  }
  buildFromTable(table) {
    if (is(table, Table) && table[Table.Symbol.IsAlias]) {
      return sql`${sql`${sql.identifier(table[Table.Symbol.Schema] ?? "")}.`.if(table[Table.Symbol.Schema])}${sql.identifier(table[Table.Symbol.OriginalName])} ${sql.identifier(table[Table.Symbol.Name])}`;
    }
    return table;
  }
  buildSelectQuery({
    withList,
    fields,
    fieldsFlat,
    where,
    having,
    table,
    joins,
    orderBy,
    groupBy,
    limit,
    offset,
    distinct,
    setOperators
  }) {
    const fieldsList = fieldsFlat ?? orderSelectedFields(fields);
    for (const f of fieldsList) {
      if (is(f.field, Column) && getTableName(f.field.table) !== (is(table, Subquery) ? table._.alias : is(table, SQLiteViewBase) ? table[ViewBaseConfig].name : is(table, SQL) ? undefined : getTableName(table)) && !((table2) => joins?.some(({ alias }) => alias === (table2[Table.Symbol.IsAlias] ? getTableName(table2) : table2[Table.Symbol.BaseName])))(f.field.table)) {
        const tableName = getTableName(f.field.table);
        throw new Error(`Your "${f.path.join("->")}" field references a column "${tableName}"."${f.field.name}", but the table "${tableName}" is not part of the query! Did you forget to join it?`);
      }
    }
    const isSingleTable = !joins || joins.length === 0;
    const withSql = this.buildWithCTE(withList);
    const distinctSql = distinct ? sql` distinct` : undefined;
    const selection = this.buildSelection(fieldsList, { isSingleTable });
    const tableSql = this.buildFromTable(table);
    const joinsSql = this.buildJoins(joins);
    const whereSql = where ? sql` where ${where}` : undefined;
    const havingSql = having ? sql` having ${having}` : undefined;
    const groupByList = [];
    if (groupBy) {
      for (const [index, groupByValue] of groupBy.entries()) {
        groupByList.push(groupByValue);
        if (index < groupBy.length - 1) {
          groupByList.push(sql`, `);
        }
      }
    }
    const groupBySql = groupByList.length > 0 ? sql` group by ${sql.join(groupByList)}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    const offsetSql = offset ? sql` offset ${offset}` : undefined;
    const finalQuery = sql`${withSql}select${distinctSql} ${selection} from ${tableSql}${joinsSql}${whereSql}${groupBySql}${havingSql}${orderBySql}${limitSql}${offsetSql}`;
    if (setOperators.length > 0) {
      return this.buildSetOperations(finalQuery, setOperators);
    }
    return finalQuery;
  }
  buildSetOperations(leftSelect, setOperators) {
    const [setOperator, ...rest] = setOperators;
    if (!setOperator) {
      throw new Error("Cannot pass undefined values to any set operator");
    }
    if (rest.length === 0) {
      return this.buildSetOperationQuery({ leftSelect, setOperator });
    }
    return this.buildSetOperations(this.buildSetOperationQuery({ leftSelect, setOperator }), rest);
  }
  buildSetOperationQuery({
    leftSelect,
    setOperator: { type, isAll, rightSelect, limit, orderBy, offset }
  }) {
    const leftChunk = sql`${leftSelect.getSQL()} `;
    const rightChunk = sql`${rightSelect.getSQL()}`;
    let orderBySql;
    if (orderBy && orderBy.length > 0) {
      const orderByValues = [];
      for (const singleOrderBy of orderBy) {
        if (is(singleOrderBy, SQLiteColumn)) {
          orderByValues.push(sql.identifier(singleOrderBy.name));
        } else if (is(singleOrderBy, SQL)) {
          for (let i = 0;i < singleOrderBy.queryChunks.length; i++) {
            const chunk = singleOrderBy.queryChunks[i];
            if (is(chunk, SQLiteColumn)) {
              singleOrderBy.queryChunks[i] = sql.identifier(this.casing.getColumnCasing(chunk));
            }
          }
          orderByValues.push(sql`${singleOrderBy}`);
        } else {
          orderByValues.push(sql`${singleOrderBy}`);
        }
      }
      orderBySql = sql` order by ${sql.join(orderByValues, sql`, `)}`;
    }
    const limitSql = typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : undefined;
    const operatorChunk = sql.raw(`${type} ${isAll ? "all " : ""}`);
    const offsetSql = offset ? sql` offset ${offset}` : undefined;
    return sql`${leftChunk}${operatorChunk}${rightChunk}${orderBySql}${limitSql}${offsetSql}`;
  }
  buildInsertQuery({
    table,
    values: valuesOrSelect,
    onConflict,
    returning,
    withList,
    select
  }) {
    const valuesSqlList = [];
    const columns = table[Table.Symbol.Columns];
    const colEntries = Object.entries(columns).filter(([_, col]) => !col.shouldDisableInsert());
    const insertOrder = colEntries.map(([, column]) => sql.identifier(this.casing.getColumnCasing(column)));
    if (select) {
      const select2 = valuesOrSelect;
      if (is(select2, SQL)) {
        valuesSqlList.push(select2);
      } else {
        valuesSqlList.push(select2.getSQL());
      }
    } else {
      const values = valuesOrSelect;
      valuesSqlList.push(sql.raw("values "));
      for (const [valueIndex, value] of values.entries()) {
        const valueList = [];
        for (const [fieldName, col] of colEntries) {
          const colValue = value[fieldName];
          if (colValue === undefined || is(colValue, Param) && colValue.value === undefined) {
            let defaultValue;
            if (col.default !== null && col.default !== undefined) {
              defaultValue = is(col.default, SQL) ? col.default : sql.param(col.default, col);
            } else if (col.defaultFn !== undefined) {
              const defaultFnResult = col.defaultFn();
              defaultValue = is(defaultFnResult, SQL) ? defaultFnResult : sql.param(defaultFnResult, col);
            } else if (!col.default && col.onUpdateFn !== undefined) {
              const onUpdateFnResult = col.onUpdateFn();
              defaultValue = is(onUpdateFnResult, SQL) ? onUpdateFnResult : sql.param(onUpdateFnResult, col);
            } else {
              defaultValue = sql`null`;
            }
            valueList.push(defaultValue);
          } else {
            valueList.push(colValue);
          }
        }
        valuesSqlList.push(valueList);
        if (valueIndex < values.length - 1) {
          valuesSqlList.push(sql`, `);
        }
      }
    }
    const withSql = this.buildWithCTE(withList);
    const valuesSql = sql.join(valuesSqlList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const onConflictSql = onConflict?.length ? sql.join(onConflict) : undefined;
    return sql`${withSql}insert into ${table} ${insertOrder} ${valuesSql}${onConflictSql}${returningSql}`;
  }
  sqlToQuery(sql2, invokeSource) {
    return sql2.toQuery({
      casing: this.casing,
      escapeName: this.escapeName,
      escapeParam: this.escapeParam,
      escapeString: this.escapeString,
      invokeSource
    });
  }
  buildRelationalQuery({
    fullSchema,
    schema,
    tableNamesMap,
    table,
    tableConfig,
    queryConfig: config,
    tableAlias,
    nestedQueryRelation,
    joinOn
  }) {
    let selection = [];
    let limit, offset, orderBy = [], where;
    const joins = [];
    if (config === true) {
      const selectionEntries = Object.entries(tableConfig.columns);
      selection = selectionEntries.map(([key, value]) => ({
        dbKey: value.name,
        tsKey: key,
        field: aliasedTableColumn(value, tableAlias),
        relationTableTsKey: undefined,
        isJson: false,
        selection: []
      }));
    } else {
      const aliasedColumns = Object.fromEntries(Object.entries(tableConfig.columns).map(([key, value]) => [
        key,
        aliasedTableColumn(value, tableAlias)
      ]));
      if (config.where) {
        const whereSql = typeof config.where === "function" ? config.where(aliasedColumns, getOperators()) : config.where;
        where = whereSql && mapColumnsInSQLToAlias(whereSql, tableAlias);
      }
      const fieldsSelection = [];
      let selectedColumns = [];
      if (config.columns) {
        let isIncludeMode = false;
        for (const [field, value] of Object.entries(config.columns)) {
          if (value === undefined) {
            continue;
          }
          if (field in tableConfig.columns) {
            if (!isIncludeMode && value === true) {
              isIncludeMode = true;
            }
            selectedColumns.push(field);
          }
        }
        if (selectedColumns.length > 0) {
          selectedColumns = isIncludeMode ? selectedColumns.filter((c) => config.columns?.[c] === true) : Object.keys(tableConfig.columns).filter((key) => !selectedColumns.includes(key));
        }
      } else {
        selectedColumns = Object.keys(tableConfig.columns);
      }
      for (const field of selectedColumns) {
        const column = tableConfig.columns[field];
        fieldsSelection.push({ tsKey: field, value: column });
      }
      let selectedRelations = [];
      if (config.with) {
        selectedRelations = Object.entries(config.with).filter((entry) => !!entry[1]).map(([tsKey, queryConfig]) => ({
          tsKey,
          queryConfig,
          relation: tableConfig.relations[tsKey]
        }));
      }
      let extras;
      if (config.extras) {
        extras = typeof config.extras === "function" ? config.extras(aliasedColumns, { sql }) : config.extras;
        for (const [tsKey, value] of Object.entries(extras)) {
          fieldsSelection.push({
            tsKey,
            value: mapColumnsInAliasedSQLToAlias(value, tableAlias)
          });
        }
      }
      for (const { tsKey, value } of fieldsSelection) {
        selection.push({
          dbKey: is(value, SQL.Aliased) ? value.fieldAlias : tableConfig.columns[tsKey].name,
          tsKey,
          field: is(value, Column) ? aliasedTableColumn(value, tableAlias) : value,
          relationTableTsKey: undefined,
          isJson: false,
          selection: []
        });
      }
      let orderByOrig = typeof config.orderBy === "function" ? config.orderBy(aliasedColumns, getOrderByOperators()) : config.orderBy ?? [];
      if (!Array.isArray(orderByOrig)) {
        orderByOrig = [orderByOrig];
      }
      orderBy = orderByOrig.map((orderByValue) => {
        if (is(orderByValue, Column)) {
          return aliasedTableColumn(orderByValue, tableAlias);
        }
        return mapColumnsInSQLToAlias(orderByValue, tableAlias);
      });
      limit = config.limit;
      offset = config.offset;
      for (const {
        tsKey: selectedRelationTsKey,
        queryConfig: selectedRelationConfigValue,
        relation
      } of selectedRelations) {
        const normalizedRelation = normalizeRelation(schema, tableNamesMap, relation);
        const relationTableName = getTableUniqueName(relation.referencedTable);
        const relationTableTsName = tableNamesMap[relationTableName];
        const relationTableAlias = `${tableAlias}_${selectedRelationTsKey}`;
        const joinOn2 = and(...normalizedRelation.fields.map((field2, i) => eq(aliasedTableColumn(normalizedRelation.references[i], relationTableAlias), aliasedTableColumn(field2, tableAlias))));
        const builtRelation = this.buildRelationalQuery({
          fullSchema,
          schema,
          tableNamesMap,
          table: fullSchema[relationTableTsName],
          tableConfig: schema[relationTableTsName],
          queryConfig: is(relation, One) ? selectedRelationConfigValue === true ? { limit: 1 } : { ...selectedRelationConfigValue, limit: 1 } : selectedRelationConfigValue,
          tableAlias: relationTableAlias,
          joinOn: joinOn2,
          nestedQueryRelation: relation
        });
        const field = sql`(${builtRelation.sql})`.as(selectedRelationTsKey);
        selection.push({
          dbKey: selectedRelationTsKey,
          tsKey: selectedRelationTsKey,
          field,
          relationTableTsKey: relationTableTsName,
          isJson: true,
          selection: builtRelation.selection
        });
      }
    }
    if (selection.length === 0) {
      throw new DrizzleError({
        message: `No fields selected for table "${tableConfig.tsName}" ("${tableAlias}"). You need to have at least one item in "columns", "with" or "extras". If you need to select all columns, omit the "columns" key or set it to undefined.`
      });
    }
    let result;
    where = and(joinOn, where);
    if (nestedQueryRelation) {
      let field = sql`json_array(${sql.join(selection.map(({ field: field2 }) => is(field2, SQLiteColumn) ? sql.identifier(this.casing.getColumnCasing(field2)) : is(field2, SQL.Aliased) ? field2.sql : field2), sql`, `)})`;
      if (is(nestedQueryRelation, Many)) {
        field = sql`coalesce(json_group_array(${field}), json_array())`;
      }
      const nestedSelection = [
        {
          dbKey: "data",
          tsKey: "data",
          field: field.as("data"),
          isJson: true,
          relationTableTsKey: tableConfig.tsName,
          selection
        }
      ];
      const needsSubquery = limit !== undefined || offset !== undefined || orderBy.length > 0;
      if (needsSubquery) {
        result = this.buildSelectQuery({
          table: aliasedTable(table, tableAlias),
          fields: {},
          fieldsFlat: [
            {
              path: [],
              field: sql.raw("*")
            }
          ],
          where,
          limit,
          offset,
          orderBy,
          setOperators: []
        });
        where = undefined;
        limit = undefined;
        offset = undefined;
        orderBy = undefined;
      } else {
        result = aliasedTable(table, tableAlias);
      }
      result = this.buildSelectQuery({
        table: is(result, SQLiteTable) ? result : new Subquery(result, {}, tableAlias),
        fields: {},
        fieldsFlat: nestedSelection.map(({ field: field2 }) => ({
          path: [],
          field: is(field2, Column) ? aliasedTableColumn(field2, tableAlias) : field2
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    } else {
      result = this.buildSelectQuery({
        table: aliasedTable(table, tableAlias),
        fields: {},
        fieldsFlat: selection.map(({ field }) => ({
          path: [],
          field: is(field, Column) ? aliasedTableColumn(field, tableAlias) : field
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    }
    return {
      tableTsKey: tableConfig.tsName,
      sql: result,
      selection
    };
  }
}

class SQLiteSyncDialect extends SQLiteDialect {
  static [entityKind] = "SQLiteSyncDialect";
  migrate(migrations, session, config) {
    const migrationsTable = config === undefined ? "__drizzle_migrations" : typeof config === "string" ? "__drizzle_migrations" : config.migrationsTable ?? "__drizzle_migrations";
    const migrationTableCreate = sql`
			CREATE TABLE IF NOT EXISTS ${sql.identifier(migrationsTable)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
    session.run(migrationTableCreate);
    const dbMigrations = session.values(sql`SELECT id, hash, created_at FROM ${sql.identifier(migrationsTable)} ORDER BY created_at DESC LIMIT 1`);
    const lastDbMigration = dbMigrations[0] ?? undefined;
    session.run(sql`BEGIN`);
    try {
      for (const migration of migrations) {
        if (!lastDbMigration || Number(lastDbMigration[2]) < migration.folderMillis) {
          for (const stmt of migration.sql) {
            session.run(sql.raw(stmt));
          }
          session.run(sql`INSERT INTO ${sql.identifier(migrationsTable)} ("hash", "created_at") VALUES(${migration.hash}, ${migration.folderMillis})`);
        }
      }
      session.run(sql`COMMIT`);
    } catch (e) {
      session.run(sql`ROLLBACK`);
      throw e;
    }
  }
}

class SQLiteAsyncDialect extends SQLiteDialect {
  static [entityKind] = "SQLiteAsyncDialect";
  async migrate(migrations, session, config) {
    const migrationsTable = config === undefined ? "__drizzle_migrations" : typeof config === "string" ? "__drizzle_migrations" : config.migrationsTable ?? "__drizzle_migrations";
    const migrationTableCreate = sql`
			CREATE TABLE IF NOT EXISTS ${sql.identifier(migrationsTable)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
    await session.run(migrationTableCreate);
    const dbMigrations = await session.values(sql`SELECT id, hash, created_at FROM ${sql.identifier(migrationsTable)} ORDER BY created_at DESC LIMIT 1`);
    const lastDbMigration = dbMigrations[0] ?? undefined;
    await session.transaction(async (tx) => {
      for (const migration of migrations) {
        if (!lastDbMigration || Number(lastDbMigration[2]) < migration.folderMillis) {
          for (const stmt of migration.sql) {
            await tx.run(sql.raw(stmt));
          }
          await tx.run(sql`INSERT INTO ${sql.identifier(migrationsTable)} ("hash", "created_at") VALUES(${migration.hash}, ${migration.folderMillis})`);
        }
      }
    });
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/query-builders/query-builder.js
class TypedQueryBuilder {
  static [entityKind] = "TypedQueryBuilder";
  getSelectedFields() {
    return this._.selectedFields;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/select.js
class SQLiteSelectBuilder {
  static [entityKind] = "SQLiteSelectBuilder";
  fields;
  session;
  dialect;
  withList;
  distinct;
  constructor(config) {
    this.fields = config.fields;
    this.session = config.session;
    this.dialect = config.dialect;
    this.withList = config.withList;
    this.distinct = config.distinct;
  }
  from(source) {
    const isPartialSelect = !!this.fields;
    let fields;
    if (this.fields) {
      fields = this.fields;
    } else if (is(source, Subquery)) {
      fields = Object.fromEntries(Object.keys(source._.selectedFields).map((key) => [key, source[key]]));
    } else if (is(source, SQLiteViewBase)) {
      fields = source[ViewBaseConfig].selectedFields;
    } else if (is(source, SQL)) {
      fields = {};
    } else {
      fields = getTableColumns(source);
    }
    return new SQLiteSelectBase({
      table: source,
      fields,
      isPartialSelect,
      session: this.session,
      dialect: this.dialect,
      withList: this.withList,
      distinct: this.distinct
    });
  }
}

class SQLiteSelectQueryBuilderBase extends TypedQueryBuilder {
  static [entityKind] = "SQLiteSelectQueryBuilder";
  _;
  config;
  joinsNotNullableMap;
  tableName;
  isPartialSelect;
  session;
  dialect;
  cacheConfig = undefined;
  usedTables = /* @__PURE__ */ new Set;
  constructor({ table, fields, isPartialSelect, session, dialect, withList, distinct }) {
    super();
    this.config = {
      withList,
      table,
      fields: { ...fields },
      distinct,
      setOperators: []
    };
    this.isPartialSelect = isPartialSelect;
    this.session = session;
    this.dialect = dialect;
    this._ = {
      selectedFields: fields,
      config: this.config
    };
    this.tableName = getTableLikeName(table);
    this.joinsNotNullableMap = typeof this.tableName === "string" ? { [this.tableName]: true } : {};
    for (const item of extractUsedTable(table))
      this.usedTables.add(item);
  }
  getUsedTables() {
    return [...this.usedTables];
  }
  createJoin(joinType) {
    return (table, on) => {
      const baseTableName = this.tableName;
      const tableName = getTableLikeName(table);
      for (const item of extractUsedTable(table))
        this.usedTables.add(item);
      if (typeof tableName === "string" && this.config.joins?.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (!this.isPartialSelect) {
        if (Object.keys(this.joinsNotNullableMap).length === 1 && typeof baseTableName === "string") {
          this.config.fields = {
            [baseTableName]: this.config.fields
          };
        }
        if (typeof tableName === "string" && !is(table, SQL)) {
          const selection = is(table, Subquery) ? table._.selectedFields : is(table, View) ? table[ViewBaseConfig].selectedFields : table[Table.Symbol.Columns];
          this.config.fields[tableName] = selection;
        }
      }
      if (typeof on === "function") {
        on = on(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
      }
      if (!this.config.joins) {
        this.config.joins = [];
      }
      this.config.joins.push({ on, table, joinType, alias: tableName });
      if (typeof tableName === "string") {
        switch (joinType) {
          case "left": {
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
          case "right": {
            this.joinsNotNullableMap = Object.fromEntries(Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false]));
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "cross":
          case "inner": {
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "full": {
            this.joinsNotNullableMap = Object.fromEntries(Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false]));
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
        }
      }
      return this;
    };
  }
  leftJoin = this.createJoin("left");
  rightJoin = this.createJoin("right");
  innerJoin = this.createJoin("inner");
  fullJoin = this.createJoin("full");
  crossJoin = this.createJoin("cross");
  createSetOperator(type, isAll) {
    return (rightSelection) => {
      const rightSelect = typeof rightSelection === "function" ? rightSelection(getSQLiteSetOperators()) : rightSelection;
      if (!haveSameKeys(this.getSelectedFields(), rightSelect.getSelectedFields())) {
        throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
      }
      this.config.setOperators.push({ type, isAll, rightSelect });
      return this;
    };
  }
  union = this.createSetOperator("union", false);
  unionAll = this.createSetOperator("union", true);
  intersect = this.createSetOperator("intersect", false);
  except = this.createSetOperator("except", false);
  addSetOperators(setOperators) {
    this.config.setOperators.push(...setOperators);
    return this;
  }
  where(where) {
    if (typeof where === "function") {
      where = where(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
    }
    this.config.where = where;
    return this;
  }
  having(having) {
    if (typeof having === "function") {
      having = having(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
    }
    this.config.having = having;
    return this;
  }
  groupBy(...columns) {
    if (typeof columns[0] === "function") {
      const groupBy = columns[0](new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      this.config.groupBy = Array.isArray(groupBy) ? groupBy : [groupBy];
    } else {
      this.config.groupBy = columns;
    }
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    } else {
      const orderByArray = columns;
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    }
    return this;
  }
  limit(limit) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).limit = limit;
    } else {
      this.config.limit = limit;
    }
    return this;
  }
  offset(offset) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).offset = offset;
    } else {
      this.config.offset = offset;
    }
    return this;
  }
  getSQL() {
    return this.dialect.buildSelectQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  as(alias) {
    const usedTables = [];
    usedTables.push(...extractUsedTable(this.config.table));
    if (this.config.joins) {
      for (const it of this.config.joins)
        usedTables.push(...extractUsedTable(it.table));
    }
    return new Proxy(new Subquery(this.getSQL(), this.config.fields, alias, false, [...new Set(usedTables)]), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
  }
  getSelectedFields() {
    return new Proxy(this.config.fields, new SelectionProxyHandler({ alias: this.tableName, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
  }
  $dynamic() {
    return this;
  }
}

class SQLiteSelectBase extends SQLiteSelectQueryBuilderBase {
  static [entityKind] = "SQLiteSelect";
  _prepare(isOneTimeQuery = true) {
    if (!this.session) {
      throw new Error("Cannot execute a query on a query builder. Please use a database instance instead.");
    }
    const fieldsList = orderSelectedFields(this.config.fields);
    const query = this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), fieldsList, "all", true, undefined, {
      type: "select",
      tables: [...this.usedTables]
    }, this.cacheConfig);
    query.joinsNotNullableMap = this.joinsNotNullableMap;
    return query;
  }
  $withCache(config) {
    this.cacheConfig = config === undefined ? { config: {}, enable: true, autoInvalidate: true } : config === false ? { enable: false } : { enable: true, autoInvalidate: true, ...config };
    return this;
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.all();
  }
}
applyMixins(SQLiteSelectBase, [QueryPromise]);
function createSetOperator(type, isAll) {
  return (leftSelect, rightSelect, ...restSelects) => {
    const setOperators = [rightSelect, ...restSelects].map((select) => ({
      type,
      isAll,
      rightSelect: select
    }));
    for (const setOperator of setOperators) {
      if (!haveSameKeys(leftSelect.getSelectedFields(), setOperator.rightSelect.getSelectedFields())) {
        throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
      }
    }
    return leftSelect.addSetOperators(setOperators);
  };
}
var getSQLiteSetOperators = () => ({
  union,
  unionAll,
  intersect,
  except
});
var union = createSetOperator("union", false);
var unionAll = createSetOperator("union", true);
var intersect = createSetOperator("intersect", false);
var except = createSetOperator("except", false);

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/query-builder.js
class QueryBuilder {
  static [entityKind] = "SQLiteQueryBuilder";
  dialect;
  dialectConfig;
  constructor(dialect) {
    this.dialect = is(dialect, SQLiteDialect) ? dialect : undefined;
    this.dialectConfig = is(dialect, SQLiteDialect) ? undefined : dialect;
  }
  $with = (alias, selection) => {
    const queryBuilder = this;
    const as = (qb) => {
      if (typeof qb === "function") {
        qb = qb(queryBuilder);
      }
      return new Proxy(new WithSubquery(qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
    };
    return { as };
  };
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: undefined,
        dialect: self.getDialect(),
        withList: queries
      });
    }
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: undefined,
        dialect: self.getDialect(),
        withList: queries,
        distinct: true
      });
    }
    return { select, selectDistinct };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? undefined, session: undefined, dialect: this.getDialect() });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? undefined,
      session: undefined,
      dialect: this.getDialect(),
      distinct: true
    });
  }
  getDialect() {
    if (!this.dialect) {
      this.dialect = new SQLiteSyncDialect(this.dialectConfig);
    }
    return this.dialect;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/insert.js
class SQLiteInsertBuilder {
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteInsertBuilder";
  values(values) {
    values = Array.isArray(values) ? values : [values];
    if (values.length === 0) {
      throw new Error("values() must be called with at least one value");
    }
    const mappedValues = values.map((entry) => {
      const result = {};
      const cols = this.table[Table.Symbol.Columns];
      for (const colKey of Object.keys(entry)) {
        const colValue = entry[colKey];
        result[colKey] = is(colValue, SQL) ? colValue : new Param(colValue, cols[colKey]);
      }
      return result;
    });
    return new SQLiteInsertBase(this.table, mappedValues, this.session, this.dialect, this.withList);
  }
  select(selectQuery) {
    const select = typeof selectQuery === "function" ? selectQuery(new QueryBuilder) : selectQuery;
    if (!is(select, SQL) && !haveSameKeys(this.table[Columns], select._.selectedFields)) {
      throw new Error("Insert select error: selected fields are not the same or are in a different order compared to the table definition");
    }
    return new SQLiteInsertBase(this.table, select, this.session, this.dialect, this.withList, true);
  }
}

class SQLiteInsertBase extends QueryPromise {
  constructor(table, values, session, dialect, withList, select) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { table, values, withList, select };
  }
  static [entityKind] = "SQLiteInsert";
  config;
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  onConflictDoNothing(config = {}) {
    if (!this.config.onConflict)
      this.config.onConflict = [];
    if (config.target === undefined) {
      this.config.onConflict.push(sql` on conflict do nothing`);
    } else {
      const targetSql = Array.isArray(config.target) ? sql`${config.target}` : sql`${[config.target]}`;
      const whereSql = config.where ? sql` where ${config.where}` : sql``;
      this.config.onConflict.push(sql` on conflict ${targetSql} do nothing${whereSql}`);
    }
    return this;
  }
  onConflictDoUpdate(config) {
    if (config.where && (config.targetWhere || config.setWhere)) {
      throw new Error('You cannot use both "where" and "targetWhere"/"setWhere" at the same time - "where" is deprecated, use "targetWhere" or "setWhere" instead.');
    }
    if (!this.config.onConflict)
      this.config.onConflict = [];
    const whereSql = config.where ? sql` where ${config.where}` : undefined;
    const targetWhereSql = config.targetWhere ? sql` where ${config.targetWhere}` : undefined;
    const setWhereSql = config.setWhere ? sql` where ${config.setWhere}` : undefined;
    const targetSql = Array.isArray(config.target) ? sql`${config.target}` : sql`${[config.target]}`;
    const setSql = this.dialect.buildUpdateSet(this.config.table, mapUpdateSet(this.config.table, config.set));
    this.config.onConflict.push(sql` on conflict ${targetSql}${targetWhereSql} do update set ${setSql}${whereSql}${setWhereSql}`);
    return this;
  }
  getSQL() {
    return this.dialect.buildInsertQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "insert",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/update.js
class SQLiteUpdateBuilder {
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteUpdateBuilder";
  set(values) {
    return new SQLiteUpdateBase(this.table, mapUpdateSet(this.table, values), this.session, this.dialect, this.withList);
  }
}

class SQLiteUpdateBase extends QueryPromise {
  constructor(table, set, session, dialect, withList) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { set, table, withList, joins: [] };
  }
  static [entityKind] = "SQLiteUpdate";
  config;
  from(source) {
    this.config.from = source;
    return this;
  }
  createJoin(joinType) {
    return (table, on) => {
      const tableName = getTableLikeName(table);
      if (typeof tableName === "string" && this.config.joins.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (typeof on === "function") {
        const from = this.config.from ? is(table, SQLiteTable) ? table[Table.Symbol.Columns] : is(table, Subquery) ? table._.selectedFields : is(table, SQLiteViewBase) ? table[ViewBaseConfig].selectedFields : undefined : undefined;
        on = on(new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })), from && new Proxy(from, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
      }
      this.config.joins.push({ on, table, joinType, alias: tableName });
      return this;
    };
  }
  leftJoin = this.createJoin("left");
  rightJoin = this.createJoin("right");
  innerJoin = this.createJoin("inner");
  fullJoin = this.createJoin("full");
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  getSQL() {
    return this.dialect.buildUpdateQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "insert",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/count.js
class SQLiteCountBuilder extends SQL {
  constructor(params) {
    super(SQLiteCountBuilder.buildEmbeddedCount(params.source, params.filters).queryChunks);
    this.params = params;
    this.session = params.session;
    this.sql = SQLiteCountBuilder.buildCount(params.source, params.filters);
  }
  sql;
  static [entityKind] = "SQLiteCountBuilderAsync";
  [Symbol.toStringTag] = "SQLiteCountBuilderAsync";
  session;
  static buildEmbeddedCount(source, filters) {
    return sql`(select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters})`;
  }
  static buildCount(source, filters) {
    return sql`select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters}`;
  }
  then(onfulfilled, onrejected) {
    return Promise.resolve(this.session.count(this.sql)).then(onfulfilled, onrejected);
  }
  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
  finally(onFinally) {
    return this.then((value) => {
      onFinally?.();
      return value;
    }, (reason) => {
      onFinally?.();
      throw reason;
    });
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/query.js
class RelationalQueryBuilder {
  constructor(mode, fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session) {
    this.mode = mode;
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
  }
  static [entityKind] = "SQLiteAsyncRelationalQueryBuilder";
  findMany(config) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? config : {}, "many") : new SQLiteRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? config : {}, "many");
  }
  findFirst(config) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? { ...config, limit: 1 } : { limit: 1 }, "first") : new SQLiteRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? { ...config, limit: 1 } : { limit: 1 }, "first");
  }
}

class SQLiteRelationalQuery extends QueryPromise {
  constructor(fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session, config, mode) {
    super();
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
    this.config = config;
    this.mode = mode;
  }
  static [entityKind] = "SQLiteAsyncRelationalQuery";
  mode;
  getSQL() {
    return this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    }).sql;
  }
  _prepare(isOneTimeQuery = false) {
    const { query, builtQuery } = this._toSQL();
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](builtQuery, undefined, this.mode === "first" ? "get" : "all", true, (rawRows, mapColumnValue) => {
      const rows = rawRows.map((row) => mapRelationalRow(this.schema, this.tableConfig, row, query.selection, mapColumnValue));
      if (this.mode === "first") {
        return rows[0];
      }
      return rows;
    });
  }
  prepare() {
    return this._prepare(false);
  }
  _toSQL() {
    const query = this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    });
    const builtQuery = this.dialect.sqlToQuery(query.sql);
    return { query, builtQuery };
  }
  toSQL() {
    return this._toSQL().builtQuery;
  }
  executeRaw() {
    if (this.mode === "first") {
      return this._prepare(false).get();
    }
    return this._prepare(false).all();
  }
  async execute() {
    return this.executeRaw();
  }
}

class SQLiteSyncRelationalQuery extends SQLiteRelationalQuery {
  static [entityKind] = "SQLiteSyncRelationalQuery";
  sync() {
    return this.executeRaw();
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/query-builders/raw.js
class SQLiteRaw extends QueryPromise {
  constructor(execute, getSQL, action, dialect, mapBatchResult) {
    super();
    this.execute = execute;
    this.getSQL = getSQL;
    this.dialect = dialect;
    this.mapBatchResult = mapBatchResult;
    this.config = { action };
  }
  static [entityKind] = "SQLiteRaw";
  config;
  getQuery() {
    return { ...this.dialect.sqlToQuery(this.getSQL()), method: this.config.action };
  }
  mapResult(result, isFromBatch) {
    return isFromBatch ? this.mapBatchResult(result) : result;
  }
  _prepare() {
    return this;
  }
  isResponseInArrayMode() {
    return false;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/db.js
class BaseSQLiteDatabase {
  constructor(resultKind, dialect, session, schema) {
    this.resultKind = resultKind;
    this.dialect = dialect;
    this.session = session;
    this._ = schema ? {
      schema: schema.schema,
      fullSchema: schema.fullSchema,
      tableNamesMap: schema.tableNamesMap
    } : {
      schema: undefined,
      fullSchema: {},
      tableNamesMap: {}
    };
    this.query = {};
    const query = this.query;
    if (this._.schema) {
      for (const [tableName, columns] of Object.entries(this._.schema)) {
        query[tableName] = new RelationalQueryBuilder(resultKind, schema.fullSchema, this._.schema, this._.tableNamesMap, schema.fullSchema[tableName], columns, dialect, session);
      }
    }
    this.$cache = { invalidate: async (_params) => {} };
  }
  static [entityKind] = "BaseSQLiteDatabase";
  query;
  $with = (alias, selection) => {
    const self = this;
    const as = (qb) => {
      if (typeof qb === "function") {
        qb = qb(new QueryBuilder(self.dialect));
      }
      return new Proxy(new WithSubquery(qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
    };
    return { as };
  };
  $count(source, filters) {
    return new SQLiteCountBuilder({ source, filters, session: this.session });
  }
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: self.session,
        dialect: self.dialect,
        withList: queries
      });
    }
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: self.session,
        dialect: self.dialect,
        withList: queries,
        distinct: true
      });
    }
    function update(table) {
      return new SQLiteUpdateBuilder(table, self.session, self.dialect, queries);
    }
    function insert(into) {
      return new SQLiteInsertBuilder(into, self.session, self.dialect, queries);
    }
    function delete_(from) {
      return new SQLiteDeleteBase(from, self.session, self.dialect, queries);
    }
    return { select, selectDistinct, update, insert, delete: delete_ };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? undefined, session: this.session, dialect: this.dialect });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? undefined,
      session: this.session,
      dialect: this.dialect,
      distinct: true
    });
  }
  update(table) {
    return new SQLiteUpdateBuilder(table, this.session, this.dialect);
  }
  $cache;
  insert(into) {
    return new SQLiteInsertBuilder(into, this.session, this.dialect);
  }
  delete(from) {
    return new SQLiteDeleteBase(from, this.session, this.dialect);
  }
  run(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.run(sequel), () => sequel, "run", this.dialect, this.session.extractRawRunValueFromBatchResult.bind(this.session));
    }
    return this.session.run(sequel);
  }
  all(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.all(sequel), () => sequel, "all", this.dialect, this.session.extractRawAllValueFromBatchResult.bind(this.session));
    }
    return this.session.all(sequel);
  }
  get(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.get(sequel), () => sequel, "get", this.dialect, this.session.extractRawGetValueFromBatchResult.bind(this.session));
    }
    return this.session.get(sequel);
  }
  values(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.values(sequel), () => sequel, "values", this.dialect, this.session.extractRawValuesValueFromBatchResult.bind(this.session));
    }
    return this.session.values(sequel);
  }
  transaction(transaction, config) {
    return this.session.transaction(transaction, config);
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/cache/core/cache.js
class Cache {
  static [entityKind] = "Cache";
}

class NoopCache extends Cache {
  strategy() {
    return "all";
  }
  static [entityKind] = "NoopCache";
  async get(_key) {
    return;
  }
  async put(_hashedQuery, _response, _tables, _config) {}
  async onMutate(_params) {}
}
async function hashQuery(sql, params) {
  const dataToHash = `${sql}-${JSON.stringify(params)}`;
  const encoder = new TextEncoder;
  const data = encoder.encode(dataToHash);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = [...new Uint8Array(hashBuffer)];
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hashHex;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-core/session.js
class ExecuteResultSync extends QueryPromise {
  constructor(resultCb) {
    super();
    this.resultCb = resultCb;
  }
  static [entityKind] = "ExecuteResultSync";
  async execute() {
    return this.resultCb();
  }
  sync() {
    return this.resultCb();
  }
}

class SQLitePreparedQuery {
  constructor(mode, executeMethod, query, cache, queryMetadata, cacheConfig) {
    this.mode = mode;
    this.executeMethod = executeMethod;
    this.query = query;
    this.cache = cache;
    this.queryMetadata = queryMetadata;
    this.cacheConfig = cacheConfig;
    if (cache && cache.strategy() === "all" && cacheConfig === undefined) {
      this.cacheConfig = { enable: true, autoInvalidate: true };
    }
    if (!this.cacheConfig?.enable) {
      this.cacheConfig = undefined;
    }
  }
  static [entityKind] = "PreparedQuery";
  joinsNotNullableMap;
  async queryWithCache(queryString, params, query) {
    if (this.cache === undefined || is(this.cache, NoopCache) || this.queryMetadata === undefined) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (this.cacheConfig && !this.cacheConfig.enable) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if ((this.queryMetadata.type === "insert" || this.queryMetadata.type === "update" || this.queryMetadata.type === "delete") && this.queryMetadata.tables.length > 0) {
      try {
        const [res] = await Promise.all([
          query(),
          this.cache.onMutate({ tables: this.queryMetadata.tables })
        ]);
        return res;
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (!this.cacheConfig) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (this.queryMetadata.type === "select") {
      const fromCache = await this.cache.get(this.cacheConfig.tag ?? await hashQuery(queryString, params), this.queryMetadata.tables, this.cacheConfig.tag !== undefined, this.cacheConfig.autoInvalidate);
      if (fromCache === undefined) {
        let result;
        try {
          result = await query();
        } catch (e) {
          throw new DrizzleQueryError(queryString, params, e);
        }
        await this.cache.put(this.cacheConfig.tag ?? await hashQuery(queryString, params), result, this.cacheConfig.autoInvalidate ? this.queryMetadata.tables : [], this.cacheConfig.tag !== undefined, this.cacheConfig.config);
        return result;
      }
      return fromCache;
    }
    try {
      return await query();
    } catch (e) {
      throw new DrizzleQueryError(queryString, params, e);
    }
  }
  getQuery() {
    return this.query;
  }
  mapRunResult(result, _isFromBatch) {
    return result;
  }
  mapAllResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  mapGetResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  execute(placeholderValues) {
    if (this.mode === "async") {
      return this[this.executeMethod](placeholderValues);
    }
    return new ExecuteResultSync(() => this[this.executeMethod](placeholderValues));
  }
  mapResult(response, isFromBatch) {
    switch (this.executeMethod) {
      case "run": {
        return this.mapRunResult(response, isFromBatch);
      }
      case "all": {
        return this.mapAllResult(response, isFromBatch);
      }
      case "get": {
        return this.mapGetResult(response, isFromBatch);
      }
    }
  }
}

class SQLiteSession {
  constructor(dialect) {
    this.dialect = dialect;
  }
  static [entityKind] = "SQLiteSession";
  prepareOneTimeQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig) {
    return this.prepareQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig);
  }
  run(query) {
    const staticQuery = this.dialect.sqlToQuery(query);
    try {
      return this.prepareOneTimeQuery(staticQuery, undefined, "run", false).run();
    } catch (err) {
      throw new DrizzleError({ cause: err, message: `Failed to run the query '${staticQuery.sql}'` });
    }
  }
  extractRawRunValueFromBatchResult(result) {
    return result;
  }
  all(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).all();
  }
  extractRawAllValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  get(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).get();
  }
  extractRawGetValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  values(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).values();
  }
  async count(sql) {
    const result = await this.values(sql);
    return result[0][0];
  }
  extractRawValuesValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
}

class SQLiteTransaction extends BaseSQLiteDatabase {
  constructor(resultType, dialect, session, schema, nestedIndex = 0) {
    super(resultType, dialect, session, schema);
    this.schema = schema;
    this.nestedIndex = nestedIndex;
  }
  static [entityKind] = "SQLiteTransaction";
  rollback() {
    throw new TransactionRollbackError;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-proxy/session.js
class SQLiteRemoteSession extends SQLiteSession {
  constructor(client, dialect, schema, batchCLient, options = {}) {
    super(dialect);
    this.client = client;
    this.schema = schema;
    this.batchCLient = batchCLient;
    this.logger = options.logger ?? new NoopLogger;
    this.cache = options.cache ?? new NoopCache;
  }
  static [entityKind] = "SQLiteRemoteSession";
  logger;
  cache;
  prepareQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig) {
    return new RemotePreparedQuery(this.client, query, this.logger, this.cache, queryMetadata, cacheConfig, fields, executeMethod, isResponseInArrayMode, customResultMapper);
  }
  async batch(queries) {
    const preparedQueries = [];
    const builtQueries = [];
    for (const query of queries) {
      const preparedQuery = query._prepare();
      const builtQuery = preparedQuery.getQuery();
      preparedQueries.push(preparedQuery);
      builtQueries.push({ sql: builtQuery.sql, params: builtQuery.params, method: builtQuery.method });
    }
    const batchResults = await this.batchCLient(builtQueries);
    return batchResults.map((result, i) => preparedQueries[i].mapResult(result, true));
  }
  async transaction(transaction, config) {
    const tx = new SQLiteProxyTransaction("async", this.dialect, this, this.schema);
    await this.run(sql.raw(`begin${config?.behavior ? " " + config.behavior : ""}`));
    try {
      const result = await transaction(tx);
      await this.run(sql`commit`);
      return result;
    } catch (err) {
      await this.run(sql`rollback`);
      throw err;
    }
  }
  extractRawAllValueFromBatchResult(result) {
    return result.rows;
  }
  extractRawGetValueFromBatchResult(result) {
    return result.rows[0];
  }
  extractRawValuesValueFromBatchResult(result) {
    return result.rows;
  }
}

class SQLiteProxyTransaction extends SQLiteTransaction {
  static [entityKind] = "SQLiteProxyTransaction";
  async transaction(transaction) {
    const savepointName = `sp${this.nestedIndex}`;
    const tx = new SQLiteProxyTransaction("async", this.dialect, this.session, this.schema, this.nestedIndex + 1);
    await this.session.run(sql.raw(`savepoint ${savepointName}`));
    try {
      const result = await transaction(tx);
      await this.session.run(sql.raw(`release savepoint ${savepointName}`));
      return result;
    } catch (err) {
      await this.session.run(sql.raw(`rollback to savepoint ${savepointName}`));
      throw err;
    }
  }
}

class RemotePreparedQuery extends SQLitePreparedQuery {
  constructor(client, query, logger, cache, queryMetadata, cacheConfig, fields, executeMethod, _isResponseInArrayMode, customResultMapper) {
    super("async", executeMethod, query, cache, queryMetadata, cacheConfig);
    this.client = client;
    this.logger = logger;
    this.fields = fields;
    this._isResponseInArrayMode = _isResponseInArrayMode;
    this.customResultMapper = customResultMapper;
    this.customResultMapper = customResultMapper;
    this.method = executeMethod;
  }
  static [entityKind] = "SQLiteProxyPreparedQuery";
  method;
  getQuery() {
    return { ...this.query, method: this.method };
  }
  async run(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    return await this.queryWithCache(this.query.sql, params, async () => {
      return await this.client(this.query.sql, params, "run");
    });
  }
  mapAllResult(rows, isFromBatch) {
    if (isFromBatch) {
      rows = rows.rows;
    }
    if (!this.fields && !this.customResultMapper) {
      return rows;
    }
    if (this.customResultMapper) {
      return this.customResultMapper(rows);
    }
    return rows.map((row) => {
      return mapResultRow(this.fields, row, this.joinsNotNullableMap);
    });
  }
  async all(placeholderValues) {
    const { query, logger, client } = this;
    const params = fillPlaceholders(query.params, placeholderValues ?? {});
    logger.logQuery(query.sql, params);
    const { rows } = await this.queryWithCache(query.sql, params, async () => {
      return await client(query.sql, params, "all");
    });
    return this.mapAllResult(rows);
  }
  async get(placeholderValues) {
    const { query, logger, client } = this;
    const params = fillPlaceholders(query.params, placeholderValues ?? {});
    logger.logQuery(query.sql, params);
    const clientResult = await this.queryWithCache(query.sql, params, async () => {
      return await client(query.sql, params, "get");
    });
    return this.mapGetResult(clientResult.rows);
  }
  mapGetResult(rows, isFromBatch) {
    if (isFromBatch) {
      rows = rows.rows;
    }
    const row = rows;
    if (!this.fields && !this.customResultMapper) {
      return row;
    }
    if (!row) {
      return;
    }
    if (this.customResultMapper) {
      return this.customResultMapper([rows]);
    }
    return mapResultRow(this.fields, row, this.joinsNotNullableMap);
  }
  async values(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    const clientResult = await this.queryWithCache(this.query.sql, params, async () => {
      return await this.client(this.query.sql, params, "values");
    });
    return clientResult.rows;
  }
  isResponseInArrayMode() {
    return this._isResponseInArrayMode;
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/drizzle-orm/sqlite-proxy/driver.js
class SqliteRemoteDatabase extends BaseSQLiteDatabase {
  static [entityKind] = "SqliteRemoteDatabase";
  async batch(batch) {
    return this.session.batch(batch);
  }
}
function drizzle(callback, batchCallback, config) {
  const dialect = new SQLiteAsyncDialect({ casing: config?.casing });
  let logger;
  let cache;
  let _batchCallback;
  let _config = {};
  if (batchCallback) {
    if (typeof batchCallback === "function") {
      _batchCallback = batchCallback;
      _config = config ?? {};
    } else {
      _batchCallback = undefined;
      _config = batchCallback;
    }
    if (_config.logger === true) {
      logger = new DefaultLogger;
    } else if (_config.logger !== false) {
      logger = _config.logger;
      cache = _config.cache;
    }
  }
  let schema;
  if (_config.schema) {
    const tablesConfig = extractTablesRelationalConfig(_config.schema, createTableRelationsHelpers);
    schema = {
      fullSchema: _config.schema,
      schema: tablesConfig.tables,
      tableNamesMap: tablesConfig.tableNamesMap
    };
  }
  const session = new SQLiteRemoteSession(callback, dialect, schema, _batchCallback, { logger, cache });
  const db = new SqliteRemoteDatabase("async", dialect, session, schema);
  db.$cache = cache;
  if (db.$cache) {
    db.$cache["invalidate"] = cache?.onMutate;
  }
  return db;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer2 = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer2;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/versions.js
var version2 = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version2;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  if (def.values.length === 0) {
    throw new Error("Cannot create literal schema with no valid values");
  }
  const values = new Set(def.values);
  inst._zod.values = values;
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process2(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process2(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, _params) => {
  const def = schema._zod.def;
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      }
    } else if (typeof val === "bigint") {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      } else {
        vals.push(Number(val));
      }
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process2(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process2(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process2(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process2(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process2(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process2(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process2(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process2(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../../home/hatch/workspace/ts-spaces/krtwn-tmr/node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union2([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union2(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
// shims/server-sdk.ts
function defineAction(def) {
  return def;
}

// server/src/schema.ts
var settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull()
});
var yards = sqliteTable("yards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  publicCode: text("public_code").notNull().unique(),
  secretHash: text("secret_hash").notNull(),
  secretPlain: text("secret_plain"),
  name: text("name").notNull(),
  character: text("character").notNull(),
  decor: text("decor").notNull().default("{}"),
  slug: text("slug").unique(),
  badge: integer("badge").notNull().default(0),
  premiumDecor: integer("premium_decor").notNull().default(0),
  inviteVoiceBlobKey: text("invite_voice_blob_key"),
  inviteVoiceMime: text("invite_voice_mime"),
  securityQuestion: text("security_question"),
  securityAnswerHash: text("security_answer_hash"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var secretAttempts = sqliteTable("secret_attempts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  publicCode: text("public_code").notNull(),
  attemptedAt: integer("attempted_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var cartons = sqliteTable("cartons", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  yardId: integer("yard_id").notNull(),
  typeId: text("type_id").notNull(),
  senderName: text("sender_name").notNull(),
  hideName: integer("hide_name").notNull().default(0),
  message: text("message").notNull(),
  visitorToken: text("visitor_token").notNull(),
  golden: integer("golden").notNull().default(0),
  voiceBlobKey: text("voice_blob_key"),
  voiceMime: text("voice_mime"),
  thanks: integer("thanks").notNull().default(0),
  season: text("season").notNull().default("ramadan"),
  drawingBlobKey: text("drawing_blob_key"),
  wrapColor: text("wrap_color").notNull().default(""),
  ribbonColor: text("ribbon_color").notNull().default(""),
  handwritingBlobKey: text("handwriting_blob_key"),
  favorite: integer("favorite").notNull().default(0),
  messageColor: text("message_color").notNull().default(""),
  signatureVoiceBlobKey: text("signature_voice_blob_key"),
  signatureVoiceMime: text("signature_voice_mime"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var contactMessages = sqliteTable("contact_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().default(""),
  message: text("message").notNull(),
  visitorToken: text("visitor_token").notNull(),
  isRead: integer("is_read").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});

// server/src/actions.ts
var cartonTypeSchema = object({
  id: string2().min(1).max(40),
  label: string2().trim().min(1).max(60),
  color: string2().regex(/^#[0-9a-fA-F]{6}$/),
  shape: _enum(["box", "tin", "basket", "crate", "clear"]),
  enabled: boolean2()
});
var siteSettingsSchema = object({
  openingAt: string2().min(10).max(40),
  homeSubtitle: string2().max(300),
  howText: string2().max(4000),
  whatsNew: string2().max(4000),
  privacyText: string2().max(6000),
  shareText: string2().max(600),
  footer: string2().max(200),
  cartonTypes: array(cartonTypeSchema).min(1).max(30),
  cartonTypesVersion: number2().int().min(0).max(10).default(0),
  features: object({
    trial: boolean2(),
    openingPreview: boolean2(),
    character: boolean2(),
    cat: boolean2(),
    whatsNew: boolean2(),
    createYard: boolean2(),
    lanternGlow: boolean2().default(true),
    inviteCard: boolean2().default(true),
    qrCode: boolean2().default(true),
    voiceGreeting: boolean2().default(true),
    goldenCarton: boolean2().default(true),
    thanksReply: boolean2().default(true),
    yardDecor: boolean2().default(true),
    houseNameBoard: boolean2().default(true),
    homeItems: boolean2().default(true),
    dayNight: boolean2().default(true),
    iftarCountdown: boolean2().default(true),
    calendarReminder: boolean2().default(true),
    eidMode: boolean2().default(true),
    dailyDua: boolean2().default(true),
    souvenirPhoto: boolean2().default(true),
    growingCrescent: boolean2().default(true),
    ambience: boolean2().default(true),
    senderSurprise: boolean2().default(true),
    doorSign: boolean2().default(true),
    yardWeather: boolean2().default(true),
    newCartonAlert: boolean2().default(true),
    drawingCarton: boolean2().default(true),
    dailyQuestion: boolean2().default(true),
    growingPalm: boolean2().default(true),
    catPlay: boolean2().default(true),
    dallahPour: boolean2().default(true),
    majlis: boolean2().default(true),
    newGifts: boolean2().default(true),
    carromGame: boolean2().default(true),
    maghribAdhan: boolean2().default(true),
    marketStalls: boolean2().default(true),
    mesaharati: boolean2().default(true),
    arda: boolean2().default(true),
    ramadanTent: boolean2().default(true),
    classicTruck: boolean2().default(true),
    fruitTrees: boolean2().default(true),
    mabkhara: boolean2().default(true),
    roofSign: boolean2().default(true),
    pwaInstall: boolean2().default(true),
    pushNotifications: boolean2().default(true),
    customSlug: boolean2().default(true),
    featuredBadge: boolean2().default(true),
    adminReports: boolean2().default(true),
    maintenanceMode: boolean2().default(true),
    iftarTable: boolean2().default(true),
    girgian: boolean2().default(true),
    lastTenNights: boolean2().default(true),
    characterWave: boolean2().default(true),
    characterNames: boolean2().default(true),
    eidCard: boolean2().default(true),
    largeText: boolean2().default(true),
    vibration: boolean2().default(true),
    directShare: boolean2().default(true),
    linkPreview: boolean2().default(true),
    securityRecovery: boolean2().default(true),
    autoBackup: boolean2().default(true),
    performanceCheck: boolean2().default(true),
    grandparents: boolean2().default(true),
    palmGrove: boolean2().default(true),
    shootingStars: boolean2().default(true),
    moonPond: boolean2().default(true),
    fountain: boolean2().default(true),
    roofMajlis: boolean2().default(true),
    pigeonTower: boolean2().default(true),
    wadi: boolean2().default(true),
    camelCaravan: boolean2().default(true),
    falcons: boolean2().default(true),
    hakawati: boolean2().default(true),
    shadowTheatre: boolean2().default(true),
    fireworks: boolean2().default(true),
    cartonWrap: boolean2().default(true),
    giftTag: boolean2().default(true),
    handwriting: boolean2().default(true),
    blessingTemplates: boolean2().default(true),
    dailyHint: boolean2().default(true),
    favoriteStar: boolean2().default(true),
    adSlot: boolean2().default(true),
    sponsor: boolean2().default(true),
    premiumDecor: boolean2().default(true),
    seoMeta: boolean2().default(true),
    aboutPage: boolean2().default(true),
    illustratedHelp: boolean2().default(true),
    contactForm: boolean2().default(true),
    cartonTapSound: boolean2().default(true),
    readBlessing: boolean2().default(true),
    yardFonts: boolean2().default(true),
    yardThemes: boolean2().default(true),
    gazelle: boolean2().default(true),
    rabbit: boolean2().default(true),
    butterflies: boolean2().default(true),
    playingKids: boolean2().default(true),
    fireflies: boolean2().default(true),
    flowerBeds: boolean2().default(true),
    pomegranateTree: boolean2().default(true),
    oldWell: boolean2().default(true),
    yardTemplates: boolean2().default(true),
    voiceInvite: boolean2().default(true),
    characterAccessories: boolean2().default(true),
    moreSkinHair: boolean2().default(true),
    characterActions: boolean2().default(true),
    wheelchair: boolean2().default(true),
    babyCharacter: boolean2().default(true),
    winterClothes: boolean2().default(true),
    bishtColors: boolean2().default(true),
    goldEmbroidery: boolean2().default(true),
    storageWarning: boolean2().default(true),
    offlineMode: boolean2().default(true),
    deviceSync: boolean2().default(true),
    heritageTale: boolean2().default(true),
    firePit: boolean2().default(true),
    coffeeRoaster: boolean2().default(true),
    saduWall: boolean2().default(true),
    oldMarket: boolean2().default(true),
    oasis: boolean2().default(true),
    sandDunes: boolean2().default(true),
    sunsetSky: boolean2().default(true),
    najdiDoors: boolean2().default(true),
    senderNamesToggle: boolean2().default(true),
    welcomeMessage: boolean2().default(true),
    doorColor: boolean2().default(true),
    animalSounds: boolean2().default(true),
    tvChannels: boolean2().default(true),
    tvRemote: boolean2().default(true),
    projector: boolean2().default(true),
    radio: boolean2().default(true),
    wallClock: boolean2().default(true),
    bookshelf: boolean2().default(true),
    prayerRug: boolean2().default(true),
    latestYards: boolean2().default(true),
    adminSearch: boolean2().default(true),
    featureSchedule: boolean2().default(true),
    trialMode: boolean2().default(true),
    ownerAnnouncement: boolean2().default(true),
    multiBackups: boolean2().default(true),
    restoreByDate: boolean2().default(true),
    shortInviteLink: boolean2().default(true),
    whatsappSticker: boolean2().default(true),
    shareCover: boolean2().default(true),
    decoratedQr: boolean2().default(true),
    realisticShadows: boolean2().default(true),
    lanternReflections: boolean2().default(true),
    chimneySmoke: boolean2().default(true),
    oldBicycle: boolean2().default(true),
    dateCart: boolean2().default(true),
    oldScale: boolean2().default(true),
    cartonPreview: boolean2().default(true),
    senderPage: boolean2().default(true),
    voiceSignature: boolean2().default(true),
    messageColor: boolean2().default(true),
    senderCard: boolean2().default(true),
    fullMoon: boolean2().default(true),
    newCartonChime: boolean2().default(true),
    touchSparkle: boolean2().default(true),
    heritageSword: boolean2().default(true),
    marketSound: boolean2().default(true),
    sandSteps: boolean2().default(true),
    waxSealSound: boolean2().default(true),
    decorNajdi: boolean2().default(true),
    decorHijazi: boolean2().default(true),
    decorSouthern: boolean2().default(true),
    decorEastern: boolean2().default(true),
    decorNorthern: boolean2().default(true)
  }),
  eidOpeningAt: string2().min(10).max(40).default("2027-03-10T06:00:00+03:00"),
  iftarTime: string2().regex(/^\d{2}:\d{2}$/).default("18:00"),
  iftarTableStartAt: string2().min(10).max(40).default("2027-02-08T18:00:00+03:00"),
  girgianAt: string2().min(10).max(40).default("2027-02-22T18:00:00+03:00"),
  lastTenStartAt: string2().min(10).max(40).default("2027-02-28T18:00:00+03:00"),
  dailyDuas: string2().max(6000).default(""),
  senderWisdoms: string2().max(6000).default(""),
  dailyQuestions: string2().max(8000).default(""),
  hakawatiStories: string2().max(12000).default(""),
  blessingTemplates: string2().max(6000).default(""),
  heritageTales: string2().max(12000).default(""),
  seoTitle: string2().max(120).default("حوش البيت \uD83C\uDF19"),
  seoDescription: string2().max(300).default("كراتين تمر بمباركات مخفية تنفتح مع مغرب أول يوم رمضان. افتح حوشك وشارك رمزه مع من تحب."),
  ad: object({
    enabled: boolean2(),
    imageUrl: string2().max(2000),
    linkUrl: string2().max(2000),
    text: string2().max(160)
  }).default({ enabled: false, imageUrl: "", linkUrl: "", text: "" }),
  sponsor: object({
    enabled: boolean2(),
    name: string2().max(80),
    logoUrl: string2().max(2000),
    linkUrl: string2().max(2000)
  }).default({ enabled: false, name: "", logoUrl: "", linkUrl: "" }),
  maxPerVisitor: number2().int().min(1).max(50),
  maxPerYard: number2().int().min(1).max(1000),
  maintenance: object({
    enabled: boolean2(),
    message: string2().max(500)
  }).default({ enabled: false, message: "الحوش في صيانة قصيرة ونرجع لكم قريباً بإذن الله \uD83C\uDF19" }),
  adhan: object({
    blobKey: string2().max(200)
  }).default({ blobKey: "" }),
  tv: object({
    enabled: boolean2(),
    source: _enum(["none", "upload", "url"]),
    url: string2().max(2000),
    blobKey: string2().max(200)
  }).default({ enabled: true, source: "none", url: "", blobKey: "" }),
  tvChannels: array(object({
    id: string2().max(40),
    name: string2().trim().min(1).max(60),
    source: _enum(["upload", "url"]),
    url: string2().max(2000),
    blobKey: string2().max(200),
    enabled: boolean2().default(true)
  })).max(10).default([]),
  radio: object({
    name: string2().trim().max(60),
    source: _enum(["none", "upload", "url"]),
    url: string2().max(2000),
    blobKey: string2().max(200)
  }).default({ name: "", source: "none", url: "", blobKey: "" }),
  featureSchedule: record(string2().max(60), object({
    from: string2().max(40),
    to: string2().max(40)
  })).default({}),
  trialFeatures: array(string2().max(60)).max(40).default([]),
  ownerAnnouncement: object({
    enabled: boolean2(),
    text: string2().max(500)
  }).default({ enabled: false, text: "" }),
  menuOrder: object({
    home: array(string2().max(40)).max(20).default(["create", "visit", "countdown", "iftar", "dua", "heritage", "games", "calendar", "install", "notify"]),
    manage: array(string2().max(40)).max(20).default(["share", "shareCode", "settings", "character"]),
    yard: array(string2().max(40)).max(20).default(["opening", "eidGift", "visitorShare", "anotherCarton", "carrom", "calendar", "souvenir", "eidCard", "mesaharati"]),
    nav: array(string2().max(40)).max(20).default(["mute", "whatsNew", "how", "largeText", "admin"]),
    footer: array(string2().max(40)).max(20).default(["about", "help", "contact", "privacy"])
  }).default({
    home: ["create", "visit", "countdown", "iftar", "dua", "heritage", "games", "calendar", "install", "notify"],
    manage: ["share", "shareCode", "settings", "character"],
    yard: ["opening", "eidGift", "visitorShare", "anotherCarton", "carrom", "calendar", "souvenir", "eidCard", "mesaharati"],
    nav: ["mute", "whatsNew", "how", "largeText", "admin"],
    footer: ["about", "help", "contact", "privacy"]
  })
});
// ترتيب القوائم الافتراضي وتنظيف أي ترتيب محفوظ (مجهول/مكرر يُحذف،
// والناقص يُلحق بآخر قائمته) — يطابق client/src/menus.ts
var MENU_ORDER_DEFAULTS = {
    home: ["create", "visit", "countdown", "iftar", "dua", "heritage", "games", "calendar", "install", "notify"],
    manage: ["share", "shareCode", "settings", "character"],
    yard: ["opening", "eidGift", "visitorShare", "anotherCarton", "carrom", "calendar", "souvenir", "eidCard", "mesaharati"],
    nav: ["mute", "whatsNew", "how", "largeText", "admin"],
    footer: ["about", "help", "contact", "privacy"]
  };
function normalizeMenuOrder(order) {
  const clean = (group) => {
    const known = MENU_ORDER_DEFAULTS[group];
    const saved = Array.isArray(order?.[group]) ? order[group] : [];
    const seen = new Set();
    const result = [];
    for (const id of saved) {
      if (known.includes(id) && !seen.has(id)) { seen.add(id); result.push(id); }
    }
    for (const id of known) if (!seen.has(id)) result.push(id);
    return result;
  };
  return { home: clean("home"), manage: clean("manage"), yard: clean("yard"), nav: clean("nav"), footer: clean("footer") };
}
var DEFAULT_SETTINGS = {
  openingAt: "2027-02-08T18:00:00+03:00",
  homeSubtitle: "افتح حوشك باسمك، وخلّ أهلك وأصدقاءك يحطّون لك كراتين تمر بمباركات مخفية… وتنفتح كلها مع مغرب أول يوم رمضان.",
  howText: `١) افتح حوشك باسمك بس، بدون حساب ولا كلمة مرور.
٢) بيطلع لك رمز سري خاص فيك — احفظه، هو مفتاح دخولك لحوشك من أي جهاز، ولا يمكن لأحد إظهاره لك إذا ضاع؛ وتقدر تضبط سؤال أمان اختياري من إعدادات حوشك لاسترجاع الدخول.
٣) خصّص شخصيات عائلتك اللي تجلس بالحوش (حتى ست شخصيات)، ثم انشر رمز الحوش العام عند أهلك وأصدقائك.
٤) كل واحد يختار كرتون تمر ويكتب مباركته، وتظل مخفية ومقفلة حتى عنك.
٥) مع مغرب أول يوم رمضان يضرب المدفع وتنفتح الكراتين واحد ورا الثاني وتقرأ المباركات.`,
  whatsNew: `أهلاً بك في حوش البيت.
• افتح حوشك وشارك رمزه مع من تحب.
• المباركات تبقى مفاجأة وتنفتح مع مغرب أول يوم رمضان.`,
  privacyText: `• لا نطلب حساباً ولا بريداً ولا رقم جوال.
• اسم الحوش ورمزه العام ظاهر لمن يملك الرمز، والكراتين تظهر بأنواعها فقط قبل موعد الفتح.
• المباركات محفوظة مخفية ولا تُعرض لأي أحد — حتى صاحب الحوش — قبل مغرب أول يوم رمضان.
• الرمز السري محفوظ عندنا بصيغة مشفرة لا يمكن قراءتها أو إظهارها؛ احتفظ به بنفسك، ولك ضبط سؤال أمان اختياري لاسترجاع الدخول (إجابته محفوظة مشفرة أيضاً).
• صاحب الحوش يقدر يحذف حوشه وكراتينه نهائياً في أي وقت من إعدادات الحوش.
• لا تستخدم الموقع لإرسال إزعاج أو محتوى مسيء؛ للإدارة حذف أي كرتون أو حوش مخالف.`,
  shareText: `حطوا لي كرتون تمر في حوشي \uD83C\uDF19
اختر نوع التمر واكتب مباركتك، وبتنفتح مع مغرب أول يوم رمضان
{code}`,
  footer: "",
  cartonTypes: [
    { id: "tamr-qassim", label: "تمور القصيم", color: "#f7f5ee", shape: "box", enabled: true },
    { id: "tamr-madina", label: "تمور المدينة", color: "#17130f", shape: "box", enabled: true },
    { id: "tamr-saqai", label: "تمر صقعي", color: "#14532d", shape: "tin", enabled: true },
    { id: "tamr-safri", label: "تمر صفري", color: "#8a5a2b", shape: "box", enabled: true },
    { id: "sukkari", label: "سكري القصيم", color: "#c98a4b", shape: "box", enabled: true },
    { id: "ajwa", label: "عجوة المدينة", color: "#5b3a29", shape: "box", enabled: true },
    { id: "khalas", label: "خلاص الأحساء", color: "#a8642c", shape: "box", enabled: true },
    { id: "safri", label: "صفري بيشة", color: "#d9a441", shape: "box", enabled: true },
    { id: "anbara", label: "عنبرة", color: "#7a4a2b", shape: "box", enabled: true },
    { id: "saqai", label: "صقعي", color: "#b07d4f", shape: "box", enabled: true },
    { id: "tin", label: "تنكة", color: "#8a8f98", shape: "tin", enabled: true },
    { id: "qaffa", label: "قفة خوص", color: "#c2a15c", shape: "basket", enabled: true },
    { id: "crate", label: "صندوق خشب", color: "#8b5e34", shape: "crate", enabled: true },
    { id: "clear", label: "علبة شفافة", color: "#bcd6e8", shape: "clear", enabled: true },
    { id: "maamoul", label: "معمول", color: "#d9b078", shape: "box", enabled: true },
    { id: "coffee", label: "قهوة عربية", color: "#6e4426", shape: "tin", enabled: true },
    { id: "bakhoor", label: "بخور", color: "#3a2c22", shape: "box", enabled: true },
    { id: "stuffed", label: "تمر محشي", color: "#8a5a2b", shape: "clear", enabled: true },
    { id: "samosa", label: "سمبوسة", color: "#d98e32", shape: "box", enabled: true },
    { id: "luqaimat", label: "لقيمات", color: "#b45f1e", shape: "box", enabled: true }
  ],
  features: {
    trial: true,
    openingPreview: true,
    character: true,
    cat: true,
    whatsNew: true,
    createYard: true,
    lanternGlow: true,
    inviteCard: true,
    qrCode: true,
    voiceGreeting: true,
    goldenCarton: true,
    thanksReply: true,
    yardDecor: true,
    houseNameBoard: true,
    homeItems: true,
    dayNight: true,
    iftarCountdown: true,
    calendarReminder: true,
    eidMode: true,
    dailyDua: true,
    souvenirPhoto: true,
    growingCrescent: true,
    ambience: true,
    senderSurprise: true,
    doorSign: true,
    yardWeather: true,
    newCartonAlert: true,
    drawingCarton: true,
    dailyQuestion: true,
    growingPalm: true,
    catPlay: true,
    dallahPour: true,
    majlis: true,
    newGifts: true,
    carromGame: true,
    maghribAdhan: true,
    marketStalls: true,
    mesaharati: true,
    arda: true,
    ramadanTent: true,
    classicTruck: true,
    fruitTrees: true,
    mabkhara: true,
    roofSign: true,
    pwaInstall: true,
    pushNotifications: true,
    customSlug: true,
    featuredBadge: true,
    adminReports: true,
    maintenanceMode: true,
    iftarTable: true,
    girgian: true,
    lastTenNights: true,
    characterWave: true,
    characterNames: true,
    eidCard: true,
    largeText: true,
    vibration: true,
    directShare: true,
    linkPreview: true,
    securityRecovery: true,
    autoBackup: true,
    performanceCheck: true,
    grandparents: true,
    palmGrove: true,
    shootingStars: true,
    moonPond: true,
    fountain: true,
    roofMajlis: true,
    pigeonTower: true,
    wadi: true,
    camelCaravan: true,
    falcons: true,
    hakawati: true,
    shadowTheatre: true,
    fireworks: true,
    cartonWrap: true,
    giftTag: true,
    handwriting: true,
    blessingTemplates: true,
    dailyHint: true,
    favoriteStar: true,
    adSlot: true,
    sponsor: true,
    premiumDecor: true,
    seoMeta: true,
    aboutPage: true,
    illustratedHelp: true,
    contactForm: true,
    cartonTapSound: true,
    readBlessing: true,
    yardFonts: true,
    yardThemes: true,
    gazelle: true,
    rabbit: true,
    butterflies: true,
    playingKids: true,
    fireflies: true,
    flowerBeds: true,
    pomegranateTree: true,
    oldWell: true,
    yardTemplates: true,
    voiceInvite: true,
    characterAccessories: true,
    moreSkinHair: true,
    characterActions: true,
    wheelchair: true,
    babyCharacter: true,
    winterClothes: true,
    bishtColors: true,
    goldEmbroidery: true,
    storageWarning: true,
    offlineMode: true,
    deviceSync: true,
    heritageTale: true,
    firePit: true,
    coffeeRoaster: true,
    saduWall: true,
    oldMarket: true,
    oasis: true,
    sandDunes: true,
    sunsetSky: true,
    najdiDoors: true,
    senderNamesToggle: true,
    welcomeMessage: true,
    doorColor: true,
    animalSounds: true,
    tvChannels: true,
    tvRemote: true,
    projector: true,
    radio: true,
    wallClock: true,
    bookshelf: true,
    prayerRug: true,
    latestYards: true,
    adminSearch: true,
    featureSchedule: true,
    trialMode: true,
    ownerAnnouncement: true,
    multiBackups: true,
    restoreByDate: true,
    shortInviteLink: true,
    whatsappSticker: true,
    shareCover: true,
    decoratedQr: true,
    realisticShadows: true,
    lanternReflections: true,
    chimneySmoke: true,
    oldBicycle: true,
    dateCart: true,
    oldScale: true,
    cartonPreview: true,
    senderPage: true,
    voiceSignature: true,
    messageColor: true,
    senderCard: true,
    fullMoon: true,
    newCartonChime: true,
    touchSparkle: true,
    heritageSword: true,
    marketSound: true,
    sandSteps: true,
    waxSealSound: true,
    decorNajdi: true,
    decorHijazi: true,
    decorSouthern: true,
    decorEastern: true,
    decorNorthern: true
  },
  eidOpeningAt: "2027-03-10T06:00:00+03:00",
  iftarTime: "18:00",
  iftarTableStartAt: "2027-02-08T18:00:00+03:00",
  girgianAt: "2027-02-22T18:00:00+03:00",
  lastTenStartAt: "2027-02-28T18:00:00+03:00",
  dailyDuas: `اللهم بلغنا رمضان وبارك لنا فيه واجعلنا فيه من المقبولين.
اللهم اجعل صيامنا صيام الصائمين وقيامنا قيام القائمين.
اللهم ارزقنا ليلة القدر واجعلنا فيها من الفائزين.
اللهم تقبل منا ومن أحبابنا صالح الأعمال.
اللهم اجعل هذا الشهر فاتحة خير وبركة على أهلنا وبيوتنا.
اللهم أعنا على ذكرك وشكرك وحسن عبادتك.
اللهم اجمع قلوبنا على طاعتك واملأ بيوتنا سكينة ونوراً.`,
  senderWisdoms: `جزاك الله خيراً، كرتونك وصل وبيفرح صاحب الحوش مع المغرب بإذن الله.
من فرّح مسلماً فرّحه الله يوم القيامة.
اللهم اجعل مباركتك نوراً لصاحبها ولك.
الكلمة الطيبة صدقة، وقد وصلت صدقتك.
بارك الله فيك وفي من تحب، وتقبل منكم الشهر.`,
  dailyQuestions: `كم عدد أبواب الجنة؟|ثمانية أبواب|سبعة أبواب|عشرة أبواب
ما أول شهر هجري؟|محرم|رمضان|رجب
في أي شهر نزل القرآن؟|رمضان|شعبان|ذو الحجة
كم عدد أركان الإسلام؟|خمسة|أربعة|ستة
ما ليلة خير من ألف شهر؟|ليلة القدر|ليلة النصف|ليلة العيد
من أول من أسلم من الرجال؟|أبو بكر الصديق|عمر بن الخطاب|علي بن أبي طالب
كم عدد سور القرآن؟|١١٤ سورة|١٢٠ سورة|١٠٠ سورة`,
  hakawatiStories: `حكاية الفانوس الصغير|في ليلة من ليالي رمضان خرج طفل صغير بفانوسه يبحث عن هلال الشهر، فوجد جاره العجوز عند الباب، فجلس بجانبه وسمع حكاية، وعاد لبيته وقلبه مليء بالنور.
حكاية الدلة الكريمة|كانت في حوش قديم دلة لا تفرغ أبداً، لأن صاحبها يصب القهوة لكل عابر، وكلما أعطى أكثر امتلأت أكثر، فتعلم أهل الحي أن الكرم يزيد ولا ينقص.
حكاية كرتون التمر|أرسلت فتاة كرتون تمر لجارتها المسنة دون أن تكتب اسمها، فدعت لها الجارة كل ليلة، وعرفت الفتاة أن أجمل الهدايا ما كان خفياً.`,
  blessingTemplates: `رمضان مبارك، تقبل الله منا ومنكم صالح الأعمال \uD83C\uDF19
كل عام وأنت بخير، جعل الله شهرك نوراً وبركة.
مبارك عليك الشهر، أعاده الله عليك باليمن والإيمان.
اللهم بلغك رمضان وبارك لك فيه وجعلك من المقبولين.
عساك من عواده، شهر مبارك عليك وعلى أهلك.`,
  seoTitle: "حوش البيت \uD83C\uDF19",
  seoDescription: "كراتين تمر بمباركات مخفية تنفتح مع مغرب أول يوم رمضان. افتح حوشك وشارك رمزه مع من تحب.",
  ad: { enabled: false, imageUrl: "", linkUrl: "", text: "" },
  sponsor: { enabled: false, name: "", logoUrl: "", linkUrl: "" },
  heritageTales: `المسحراتي والفانوس|قديماً كان المسحراتي يجوب أزقة الحي قبل الفجر بطبلته وفانوسه، ينادي الأهالي بأسمائهم للسحور، فتضاء النوافذ واحدة تلو الأخرى.|\uD83C\uDFEE
مدفع رمضان|كان مدفع رمضان يُضرب من مكان مرتفع ليسمعه أهل المدينة كلهم، فيعرف الصائمون أن وقت الإفطار حان، ويجتمع الأطفال حوله بفرح.|\uD83D\uDCA5
الفانوس أبو شمعة|قبل الكهرباء كان الأطفال يحملون فوانيس الشمع وهم يزورون الجيران بعد التراويح، يغنون ويأخذون الحلوى والتمر.|\uD83D\uDD6F️
سفرة الحوش|كانت العائلات تفطر في حوش البيت على سفرة واحدة: تمر ولبن وشوربة وسمبوسة، والباب مفتوح لكل عابر سبيل.|\uD83C\uDF34
القرقيعان|في منتصف رمضان يلبس الأطفال ملابسهم التراثية ويطرقون أبواب الجيران بأكياسهم، فيملؤونها بالمكسرات والحلوى.|\uD83C\uDF6C`,
  cartonTypesVersion: 2,
  maxPerVisitor: 5,
  maxPerYard: 300,
  maintenance: { enabled: false, message: "الحوش في صيانة قصيرة ونرجع لكم قريباً بإذن الله \uD83C\uDF19" },
  adhan: { blobKey: "" },
  tv: { enabled: true, source: "none", url: "", blobKey: "" },
  tvChannels: [],
  radio: { name: "", source: "none", url: "", blobKey: "" },
  featureSchedule: {},
  trialFeatures: [],
  ownerAnnouncement: { enabled: false, text: "" },
  menuOrder: {
    home: ["create", "visit", "countdown", "iftar", "dua", "heritage", "games", "calendar", "install", "notify"],
    manage: ["share", "shareCode", "settings", "character"],
    yard: ["opening", "eidGift", "visitorShare", "anotherCarton", "carrom", "calendar", "souvenir", "eidCard", "mesaharati"],
    nav: ["mute", "whatsNew", "how", "largeText", "admin"],
    footer: ["about", "help", "contact", "privacy"]
  }
};
async function loadSettings(ctx, rawMode = false) {
  const db = ctx.db();
  const rows = await db.select().from(settings).where(eq(settings.key, "site"));
  const raw = rows[0]?.value;
  if (!raw)
    return DEFAULT_SETTINGS;
  try {
    const stored = JSON.parse(raw);
    const parsed = siteSettingsSchema.safeParse({
      ...DEFAULT_SETTINGS,
      ...stored,
      features: { ...DEFAULT_SETTINGS.features, ...stored.features },
      tv: { ...DEFAULT_SETTINGS.tv, ...stored.tv },
      adhan: { ...DEFAULT_SETTINGS.adhan, ...stored.adhan },
      radio: { ...DEFAULT_SETTINGS.radio, ...stored.radio },
      maintenance: { ...DEFAULT_SETTINGS.maintenance, ...stored.maintenance },
      ad: { ...DEFAULT_SETTINGS.ad, ...stored.ad },
      sponsor: { ...DEFAULT_SETTINGS.sponsor, ...stored.sponsor },
      ownerAnnouncement: { ...DEFAULT_SETTINGS.ownerAnnouncement, ...stored.ownerAnnouncement },
      menuOrder: normalizeMenuOrder(stored.menuOrder)
    });
    if (!parsed.success)
      return DEFAULT_SETTINGS;
    const s = parsed.data;
    s.menuOrder = normalizeMenuOrder(s.menuOrder);
    if (s.cartonTypesVersion < 2) {
      const have = new Set(s.cartonTypes.map((t) => t.id));
      const fresh = s.cartonTypesVersion < 1
        ? DEFAULT_SETTINGS.cartonTypes
        : DEFAULT_SETTINGS.cartonTypes.filter((t) => t.id.startsWith("tamr-"));
      s.cartonTypes = [...fresh.filter((t) => !have.has(t.id)), ...s.cartonTypes];
    }
    const clean = (v) => v.replaceAll("حطّ لي حوش البيت في حوشي", "حطوا لي كرتون تمر في حوشي").replaceAll("حط لي حوش البيت في حوشي", "حطوا لي كرتون تمر في حوشي").replaceAll("حطّ لي كرتون تمر في حوشي", "حطوا لي كرتون تمر في حوشي").replaceAll("وبتنفتح مع مغرب أول يوم رمضان.\nرمز الحوش: {code}", "وبتنفتح مع مغرب أول يوم رمضان\n{code}").replaceAll("(حتى أربع)", "(حتى ست شخصيات)").replaceAll("هو مفتاح دخولك لحوشك من أي جهاز، ولا يمكن استرجاعه إذا ضاع.", "هو مفتاح دخولك لحوشك من أي جهاز، ولا يمكن لأحد إظهاره لك إذا ضاع؛ وتقدر تضبط سؤال أمان اختياري من إعدادات حوشك لاسترجاع الدخول.").replaceAll("الرمز السري محفوظ عندنا بصيغة مشفرة لا يمكن قراءتها أو استرجاعها؛ احتفظ به بنفسك.", "الرمز السري محفوظ عندنا بصيغة مشفرة لا يمكن قراءتها أو إظهارها؛ احتفظ به بنفسك، ولك ضبط سؤال أمان اختياري لاسترجاع الدخول (إجابته محفوظة مشفرة أيضاً).");
    if (!rawMode && s.features.featureSchedule) {
      const now = Date.now();
      const feats = { ...s.features };
      for (const [key, win] of Object.entries(s.featureSchedule)) {
        if (!(key in feats))
          continue;
        const from = win.from ? new Date(win.from).getTime() : 0;
        const to = win.to ? new Date(win.to).getTime() : Number.POSITIVE_INFINITY;
        feats[key] = now >= from && now <= to;
      }
      s.features = feats;
    }
    // إنشاء حوش جديد متاح دائماً لكل زائر بأمر ZE
    if (s.tv.source !== "none" && (s.tv.url || s.tv.blobKey)
      && !s.tvChannels.some((ch) => ch.id === "main"
        || (s.tv.url && ch.url === s.tv.url)
        || (s.tv.blobKey && ch.blobKey === s.tv.blobKey))) {
      const fileName = s.tv.url.split("/").filter(Boolean).pop() ?? "";
      const derived = fileName.replace(/\.(mp4|webm|mov|m4v)$/i, "");
      s.tvChannels = [{
        id: "main",
        name: derived || "فيديو التلفاز",
        source: s.tv.source,
        url: s.tv.url,
        blobKey: s.tv.blobKey,
        enabled: true
      }, ...s.tvChannels].slice(0, 10);
      s.tv = { ...s.tv, source: "none", url: "", blobKey: "" };
    }
    s.features = { ...s.features, createYard: true };
    const recovery = (v) => s.features.securityRecovery ? v : v.replaceAll("؛ وتقدر تضبط سؤال أمان اختياري من إعدادات حوشك لاسترجاع الدخول", "").replaceAll("، ولك ضبط سؤال أمان اختياري لاسترجاع الدخول (إجابته محفوظة مشفرة أيضاً)", "");
    return {
      ...s,
      homeSubtitle: clean(s.homeSubtitle),
      howText: recovery(clean(s.howText)),
      whatsNew: clean(s.whatsNew),
      privacyText: recovery(clean(s.privacyText)),
      shareText: clean(s.shareText),
      footer: s.footer.includes("جميع الحقوق") ? "" : clean(s.footer)
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}
var isOpened = (s) => Date.now() >= new Date(s.openingAt).getTime();
async function saveSettings(ctx, settings2) {
  const value = JSON.stringify(settings2);
  await ctx.db().insert(settings).values({ key: "site", value }).onConflictDoUpdate({ target: settings.key, set: { value } });
  ctx.invalidateQueries();
}
var characterSchema = object({
  kind: _enum(["girl", "boy", "grandpa", "grandma", "baby", "none"]),
  region: _enum(["najdi", "eastern", "hijazi", "southern", "northern"]),
  color: string2().regex(/^#[0-9a-fA-F]{6}$/),
  skin: string2().regex(/^#[0-9a-fA-F]{6}$/),
  hairStyle: _enum(["long", "bun", "braid", "short", "curly", "ponytail", "buzz"]),
  hairColor: string2().regex(/^#[0-9a-fA-F]{6}$/),
  headwear: _enum(["shemagh", "ghutra", "hair"]),
  shemaghColor: _enum(["red", "white", "black", "beige"]).default("red"),
  beard: boolean2(),
  name: string2().trim().max(30).default(""),
  greeting: string2().trim().max(80).default(""),
  glasses: boolean2().default(false),
  sunglasses: boolean2().default(false),
  watch: boolean2().default(false),
  prayerBeads: boolean2().default(false),
  action: _enum(["coffee", "wave", "clap", "sit"]).default("coffee"),
  wheelchair: boolean2().default(false),
  winter: boolean2().default(false),
  bishtColor: _enum(["black", "brown", "navy", "beige"]).default("black"),
  goldEmbroidery: boolean2().default(false)
});
var DEFAULT_CHARACTER = {
  kind: "boy",
  region: "najdi",
  color: "#f3ead8",
  skin: "#d9a066",
  hairStyle: "long",
  hairColor: "#2b1c12",
  headwear: "shemagh",
  shemaghColor: "red",
  beard: false,
  name: "",
  greeting: "",
  glasses: false,
  sunglasses: false,
  watch: false,
  prayerBeads: false,
  action: "coffee",
  wheelchair: false,
  winter: false,
  bishtColor: "black",
  goldEmbroidery: false
};
function parseCharacters(raw) {
  try {
    const data = JSON.parse(raw);
    const list = Array.isArray(data) ? data : [data];
    return list.slice(0, 6).map((item) => {
      const p = characterSchema.safeParse({
        ...DEFAULT_CHARACTER,
        ...item
      });
      return p.success ? p.data : DEFAULT_CHARACTER;
    }).filter((c) => c.kind !== "none");
  } catch {
    return [DEFAULT_CHARACTER];
  }
}
var decorSchema = object({
  carpet: string2().regex(/^#[0-9a-fA-F]{6}$/),
  lantern: string2().regex(/^#[0-9a-fA-F]{6}$/),
  bunting: string2().regex(/^#[0-9a-fA-F]{6}$/),
  city: string2().trim().min(1).max(40).default("الرياض"),
  font: _enum(["ruqaa", "lemonada", "plex", "amiri", "cairo", "tajawal"]).default("ruqaa"),
  theme: _enum(["sand", "palm", "night", "rose", "sea"]).default("sand"),
  showSenderNames: boolean2().default(false),
  welcomeMessage: string2().trim().max(160).default(""),
  doorColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
  style: _enum(["", "najdi", "hijazi", "southern", "eastern", "northern"]).default(""),
  items: object({
    carpetPattern: _enum(["sadu", "plain", "medallion"]).default("sadu"),
    cushionColor: string2().regex(/^#[0-9a-fA-F]{6}$/).default("#8c2f42"),
    showCushions: boolean2().default(true),
    tableShape: _enum(["round", "rect", "none"]).default("round"),
    tableColor: string2().regex(/^#[0-9a-fA-F]{6}$/).default("#6e4725"),
    tableTop: _enum(["dallah", "dates", "sweets", "empty"]).default("dallah"),
    wallColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    trimColor: string2().regex(/^#[0-9a-fA-F]{6}$/).default("#fbf5ea"),
    lanternCount: number2().int().min(0).max(8).default(5),
    showBunting: boolean2().default(true),
    showPlants: boolean2().default(true),
    plantColor: string2().regex(/^#[0-9a-fA-F]{6}$/).default("#2e7d4a"),
    showNameBoard: boolean2().default(true),
    nameBoardColor: string2().regex(/^#[0-9a-fA-F]{6}$/).default("#5f3a1e"),
    lighting: _enum(["warm", "bright", "soft"]).default("warm"),
    showDallah: boolean2().default(true),
    playingKids: boolean2().default(true),
    showCat: boolean2().default(true),
    showLanterns: boolean2().default(true),
    showStringLights: boolean2().default(true),
    showPalms: boolean2().default(true),
    showTv: boolean2().default(true),
    showCannon: boolean2().default(true),
    showCarpet: boolean2().default(true),
    showMountains: boolean2().default(true),
    showClouds: boolean2().default(true),
    showBackWall: boolean2().default(true),
    showSideWalls: boolean2().default(true),
    showTower: boolean2().default(true),
    showWindows: boolean2().default(true),
    showPathway: boolean2().default(true),
    showGrass: boolean2().default(true),
    palmColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    catColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    cannonColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    tvColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    groundColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    mountainColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    pathwayColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    grassColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    backWallColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    windowColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
    hiddenExtras: array(string2().trim().min(1).max(40)).max(80).default([])
  }).default({
    carpetPattern: "sadu",
    cushionColor: "#8c2f42",
    showCushions: true,
    tableShape: "round",
    tableColor: "#6e4725",
    tableTop: "dallah",
    wallColor: "",
    trimColor: "#fbf5ea",
    lanternCount: 5,
    showBunting: true,
    showPlants: true,
    plantColor: "#2e7d4a",
    showNameBoard: true,
    nameBoardColor: "#5f3a1e",
    lighting: "warm",
    showDallah: true,
    playingKids: true,
    showCat: true,
    showLanterns: true,
    showStringLights: true,
    showPalms: true,
    showTv: true,
    showCannon: true,
    showCarpet: true,
    showMountains: true,
    showClouds: true,
    showBackWall: true,
    showSideWalls: true,
    showTower: true,
    showWindows: true,
    showPathway: true,
    showGrass: true,
    palmColor: "",
    catColor: "",
    cannonColor: "",
    tvColor: "",
    groundColor: "",
    mountainColor: "",
    pathwayColor: "",
    grassColor: "",
    backWallColor: "",
    windowColor: "",
    hiddenExtras: []
  })
});
var DEFAULT_DECOR = {
  carpet: "#8e1a28",
  lantern: "#ffb84d",
  bunting: "#0e7c8c",
  city: "الرياض",
  font: "ruqaa",
  theme: "sand",
  showSenderNames: false,
  welcomeMessage: "",
  doorColor: "",
  style: "",
  items: { carpetPattern: "sadu", cushionColor: "#8c2f42", showCushions: true, tableShape: "round", tableColor: "#6e4725", tableTop: "dallah", wallColor: "", trimColor: "#fbf5ea", lanternCount: 5, showBunting: true, showPlants: true, plantColor: "#2e7d4a", showNameBoard: true, nameBoardColor: "#5f3a1e", lighting: "warm", showDallah: true, playingKids: true, showCat: true, showLanterns: true, showStringLights: true, showPalms: true, showTv: true, showCannon: true, showCarpet: true, showMountains: true, showClouds: true, showBackWall: true, showSideWalls: true, showTower: true, showWindows: true, showPathway: true, showGrass: true, palmColor: "", catColor: "", cannonColor: "", tvColor: "", groundColor: "", mountainColor: "", pathwayColor: "", grassColor: "", backWallColor: "", windowColor: "", hiddenExtras: [] }
};
function parseDecor(raw) {
  try {
    const parsed = decorSchema.safeParse({ ...DEFAULT_DECOR, ...JSON.parse(raw) });
    return parsed.success ? parsed.data : DEFAULT_DECOR;
  } catch {
    return DEFAULT_DECOR;
  }
}
function cartonOpened(settings2, season) {
  const at = season === "eid" ? settings2.eidOpeningAt : settings2.openingAt;
  return Date.now() >= new Date(at).getTime();
}
var CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function randomCode(len) {
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length] ?? "A").join("");
}
async function hashSecret(secret) {
  const data = new TextEncoder().encode(`krtwn-tmr:${secret.toUpperCase()}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
// استرجاع سرّ حوش قديم خُزّن مجزّأً فقط (٣ أو ٤ خانات): تُجرَّب الاحتمالات
// في الخادم حتى تطابق البصمة. لا يُستدعى إلا من إجراء الإدارة المحمي.
var SHA256_K = new Int32Array([
  1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075,
  -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716,
  -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
  -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895,
  666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259,
  -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344,
  430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779,
  1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998
]);
var sha256W = new Int32Array(64);
function secretHashFirstWord(c0, c1, c2, c3) {
  const w = sha256W;
  w[0] = 1802663031;
  w[1] = 1848472685;
  w[2] = 1916403712 | c0 << 8 | c1;
  if (c3 < 0) {
    w[3] = c2 << 24 | 8388608;
    w[15] = 104;
  } else {
    w[3] = c2 << 24 | c3 << 16 | 32768;
    w[15] = 112;
  }
  for (let i = 4; i < 15; i++)
    w[i] = 0;
  for (let i = 16; i < 64; i++) {
    const x = w[i - 15], y = w[i - 2];
    w[i] = w[i - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3) + w[i - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ y >>> 10) | 0;
  }
  let a = 1779033703, b = -1150833019, c = 1013904242, d = -1521486534;
  let e = 1359893119, f = -1694144372, g = 528734635, h = 1541459225;
  for (let i = 0; i < 64; i++) {
    const t1 = h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + ((e & f) ^ ~e & g) + SHA256_K[i] + w[i] | 0;
    const t2 = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + ((a & b) ^ (a & c) ^ (b & c)) | 0;
    h = g;
    g = f;
    f = e;
    e = d + t1 | 0;
    d = c;
    c = b;
    b = a;
    a = t1 + t2 | 0;
  }
  return a + 1779033703 | 0;
}
async function recoverSecretFromHash(secretHash, publicCode) {
  const target = parseInt(secretHash.slice(0, 8), 16) | 0;
  const codes = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", (ch) => ch.charCodeAt(0));
  const lengths = publicCode.length >= 4 ? [4, 3] : [3, 4];
  for (const len of lengths) {
    for (const a of codes)
      for (const b of codes)
        for (const c of codes) {
          if (len === 3) {
            if (secretHashFirstWord(a, b, c, -1) === target) {
              const secret = String.fromCharCode(a, b, c);
              if (await hashSecret(secret) === secretHash)
                return secret;
            }
          } else {
            for (const d of codes) {
              if (secretHashFirstWord(a, b, c, d) === target) {
                const secret = String.fromCharCode(a, b, c, d);
                if (await hashSecret(secret) === secretHash)
                  return secret;
              }
            }
          }
        }
  }
  return null;
}
var RESERVED_SLUGS = new Set(["admin", "home", "trial", "preview", "create", "restore", "api", "login", "support", "help", "ramadan", "eid", "yard", "house"]);
var BLOCKED_SLUG_WORDS = ["fuck", "shit", "bitch", "sex", "porn", "xxx", "كلب", "خنزير", "قحبة", "شرموط", "زبالة", "حقير", "لعنة"];
function validateSlug(slug) {
  if (!/^[a-z0-9][a-z0-9-]{2,23}$/.test(slug)) {
    return "الرابط بأحرف إنجليزية صغيرة وأرقام وشرطة، من ٣ إلى ٢٤ خانة، ويبدأ بحرف أو رقم.";
  }
  if (RESERVED_SLUGS.has(slug))
    return "هذا الرابط محجوز للموقع، اختر غيره.";
  if (BLOCKED_SLUG_WORDS.some((w) => slug.includes(w)))
    return "اختر رابطاً ألطف من كذا.";
  return null;
}
async function yardByPublicCode(ctx, code) {
  const db = ctx.db();
  const rows = await db.select().from(yards).where(eq(yards.publicCode, code.trim().toUpperCase())).limit(1);
  return rows[0] ?? null;
}
var SECRET_WINDOW_MS = 15 * 60000;
var SECRET_MAX_FAILURES = 5;
async function yardBySecret(ctx, secretCode) {
  const cleaned = secretCode.trim().toUpperCase().replace(/[\s_]+/g, "");
  const dash = cleaned.indexOf("-");
  const half = cleaned.length === 6 || cleaned.length === 8 ? cleaned.length / 2 : 0;
  const publicCode = dash >= 1 ? cleaned.slice(0, dash) : half ? cleaned.slice(0, half) : "";
  const secretPart = dash >= 1 ? cleaned.slice(dash + 1) : half ? cleaned.slice(half) : "";
  if (publicCode.length < 3 || !secretPart)
    return null;
  const db = ctx.db();
  const inserted = await db.insert(secretAttempts).values({ publicCode }).returning({ id: secretAttempts.id }).catch(() => []);
  const attemptId = inserted[0]?.id;
  const now = Date.now();
  const countAttempts = async (where) => {
    const rows = await db.select({ n: sql`count(*)` }).from(secretAttempts).where(where);
    return rows[0]?.n ?? 0;
  };
  const [yardMinute, yardFiveMinutes, failureCount] = await Promise.all([
    countAttempts(sql`${secretAttempts.publicCode} = ${publicCode} AND ${secretAttempts.attemptedAt} > ${now - 60000}`),
    countAttempts(sql`${secretAttempts.publicCode} = ${publicCode} AND ${secretAttempts.attemptedAt} > ${now - 5 * 60000}`),
    countAttempts(sql`${secretAttempts.publicCode} = ${publicCode} AND ${secretAttempts.attemptedAt} > ${now - SECRET_WINDOW_MS}`)
  ]);
  if (yardMinute > 10 || yardFiveMinutes > 30) {
    if (attemptId !== undefined) {
      await db.delete(secretAttempts).where(eq(secretAttempts.id, attemptId)).catch(() => {});
    }
    return null;
  }
  if (failureCount >= 3) {
    const delayMs = failureCount >= 20 ? 15000 : failureCount >= 10 ? 8000 : failureCount >= SECRET_MAX_FAILURES ? 4000 : 1200;
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
  const globalFailures = await db.select({ n: sql`count(*)` }).from(secretAttempts).where(sql`${secretAttempts.attemptedAt} > ${Date.now() - 60000}`);
  const globalCount = globalFailures[0]?.n ?? 0;
  if (globalCount >= 60) {
    await new Promise((resolve) => setTimeout(resolve, globalCount >= 300 ? 1e4 : globalCount >= 150 ? 6000 : 3000));
  }
  const yard = await yardByPublicCode(ctx, publicCode);
  const hash = await hashSecret(secretPart);
  if (!yard || hash !== yard.secretHash) {
    await db.delete(secretAttempts).where(sql`${secretAttempts.attemptedAt} < ${Date.now() - 24 * 60 * 60000}`).catch(() => {});
    return null;
  }
  await db.delete(secretAttempts).where(eq(secretAttempts.publicCode, publicCode)).catch(() => {});
  return yard;
}
var cartonOutSchema = object({
  id: number2(),
  typeId: string2(),
  createdAt: string2(),
  senderName: string2().nullable(),
  message: string2().nullable(),
  golden: boolean2(),
  hasVoice: boolean2(),
  voiceUrl: string2().nullable(),
  thanks: boolean2(),
  season: string2(),
  hasDrawing: boolean2(),
  drawingUrl: string2().nullable(),
  wrapColor: string2(),
  ribbonColor: string2(),
  giftTagName: string2().nullable(),
  hasHandwriting: boolean2(),
  handwritingUrl: string2().nullable(),
  favorite: boolean2(),
  messageColor: string2(),
  hasSignature: boolean2(),
  signatureUrl: string2().nullable()
});
var yardOutSchema = object({
  publicCode: string2(),
  slug: string2().nullable(),
  badge: boolean2(),
  premiumDecor: boolean2(),
  inviteVoiceUrl: string2().nullable(),
  securityQuestion: string2().nullable(),
  name: string2(),
  characters: array(characterSchema).max(6),
  decor: decorSchema,
  cartons: array(cartonOutSchema),
  opened: boolean2(),
  eidOpened: boolean2()
});
async function yardOut(ctx, yard, settings2) {
  const db = ctx.db();
  const opened = isOpened(settings2);
  const rows = await db.select().from(cartons).where(eq(cartons.yardId, yard.id)).orderBy(asc(cartons.id));
  const cartons2 = await Promise.all(rows.map(async (c) => {
    const released = cartonOpened(settings2, c.season);
    return {
      id: c.id,
      typeId: c.typeId,
      createdAt: c.createdAt.toISOString(),
      senderName: !c.hideName && (released || settings2.features.senderNamesToggle && parseDecor(yard.decor).showSenderNames) ? c.senderName : null,
      message: released ? c.message : null,
      golden: c.golden === 1,
      hasVoice: Boolean(c.voiceBlobKey),
      voiceUrl: released && c.voiceBlobKey ? await ctx.blobs.getUrl(c.voiceBlobKey) : null,
      thanks: c.thanks === 1,
      season: c.season,
      hasDrawing: Boolean(c.drawingBlobKey),
      drawingUrl: released && c.drawingBlobKey ? await ctx.blobs.getUrl(c.drawingBlobKey) : null,
      wrapColor: settings2.features.cartonWrap ? c.wrapColor : "",
      ribbonColor: settings2.features.cartonWrap ? c.ribbonColor : "",
      giftTagName: settings2.features.giftTag && !c.hideName && (released || settings2.features.senderNamesToggle && parseDecor(yard.decor).showSenderNames) ? c.senderName : null,
      hasHandwriting: Boolean(c.handwritingBlobKey),
      handwritingUrl: released && c.handwritingBlobKey ? await ctx.blobs.getUrl(c.handwritingBlobKey) : null,
      favorite: c.favorite === 1,
      messageColor: released && settings2.features.messageColor ? c.messageColor : "",
      hasSignature: Boolean(c.signatureVoiceBlobKey),
      signatureUrl: released && settings2.features.voiceSignature && c.signatureVoiceBlobKey ? await ctx.blobs.getUrl(c.signatureVoiceBlobKey) : null
    };
  }));
  return {
    publicCode: yard.publicCode,
    slug: yard.slug ?? null,
    badge: yard.badge === 1,
    premiumDecor: yard.premiumDecor === 1,
    inviteVoiceUrl: settings2.features.voiceInvite && yard.inviteVoiceBlobKey ? await ctx.blobs.getUrl(yard.inviteVoiceBlobKey) : null,
    securityQuestion: yard.securityQuestion ?? null,
    name: yard.name,
    characters: parseCharacters(yard.character),
    decor: parseDecor(yard.decor),
    opened,
    eidOpened: cartonOpened(settings2, "eid"),
    cartons: cartons2
  };
}
var okResponse = object({ ok: literal(true) });
async function deleteYardBlobs(ctx, yardId) {
  const db = ctx.db();
  const [yardRows, cartonRows] = await Promise.all([
    db.select().from(yards).where(eq(yards.id, yardId)).limit(1),
    db.select().from(cartons).where(eq(cartons.yardId, yardId))
  ]);
  const keys = [
    yardRows[0]?.inviteVoiceBlobKey,
    ...cartonRows.flatMap((c) => [c.voiceBlobKey, c.drawingBlobKey, c.handwritingBlobKey, c.signatureVoiceBlobKey])
  ].filter((k) => Boolean(k));
  await Promise.all(keys.map((k) => ctx.blobs.delete(k).catch(() => {})));
}
function requireOwner(ctx) {
  if (!ctx.viewer?.isOwner)
    throw new Error("هذه الصفحة لصاحب الموقع فقط.");
}
async function makeBackup(ctx, daily = false) {
  const db = ctx.db();
  const settings2 = await loadSettings(ctx, true);
  const yardRows = await db.select().from(yards);
  const cartonRows = await db.select().from(cartons);
  const snapshot = {
    at: new Date().toISOString(),
    settings: settings2,
    yards: yardRows.map((y) => ({ ...y, createdAt: y.createdAt.toISOString() })),
    cartons: cartonRows.map((c) => ({ ...c, createdAt: c.createdAt.toISOString() }))
  };
  const key = daily ? `backup:${snapshot.at.slice(0, 10)}` : `backup:${snapshot.at}`;
  await db.insert(settings).values({ key, value: JSON.stringify(snapshot) }).onConflictDoUpdate({ target: settings.key, set: { value: JSON.stringify(snapshot) } });
  return { key, at: snapshot.at, yards: yardRows.length, cartons: cartonRows.length };
}
function assertDirectVideoUrl(url) {
  if (url.startsWith("/") && !url.startsWith("//")) {
    if (url.includes("..") || url.includes("\\") || /\s/.test(url))
      throw new Error("المسار النسبي غير صحيح، مثال: /videos/clip.mp4");
    if (!/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(url))
      throw new Error("لازم ملف فيديو مباشر ينتهي بـ mp4 أو webm، مثال: /videos/clip.mp4");
    return;
  }
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error("الرابط غير صحيح.");
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:")
    throw new Error("الرابط لازم يبدأ بـ https أو مسار نسبي مثل /videos/clip.mp4.");
  if (!/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(parsed.pathname + parsed.search))
    throw new Error("لازم رابط ملف فيديو مباشر ينتهي بـ mp4 أو webm (مو رابط صفحة يوتيوب).");
}
var Actions = {
  getSite: defineAction({
    description: "إعدادات الموقع العامة وموعد الفتح وحالة الفتح، وهل الزائر صاحب الموقع.",
    request: object({}),
    response: object({
      settings: siteSettingsSchema,
      tvVideoUrl: string2().nullable(),
      tvChannels: array(object({ id: string2(), name: string2(), url: string2(), enabled: boolean2() })),
      radioUrl: string2().nullable(),
      radioName: string2(),
      adhanUrl: string2().nullable(),
      opened: boolean2(),
      isOwner: boolean2(),
      serverNow: string2()
    }),
    async handler(ctx) {
      const loaded = await loadSettings(ctx);
      const settings2 = loaded.features.trialMode && ctx.viewer?.isOwner !== true && loaded.trialFeatures.length ? { ...loaded, features: {
        ...loaded.features,
        ...Object.fromEntries(loaded.trialFeatures.map((k) => [k, false])),
        createYard: true
      } } : loaded;
      const tvChannels = (await Promise.all(settings2.tvChannels.map(async (ch) => ({
        id: ch.id,
        name: ch.name,
        url: ch.source === "upload" && ch.blobKey ? await ctx.blobs.getUrl(ch.blobKey) : ch.url,
        enabled: ch.enabled
      })))).filter((ch) => ch.url);
      const tvVideoUrl = tvChannels.find((ch) => ch.enabled)?.url ?? null;
      const radioUrl = settings2.features.radio ? settings2.radio.source === "upload" && settings2.radio.blobKey ? await ctx.blobs.getUrl(settings2.radio.blobKey) : settings2.radio.source === "url" && settings2.radio.url ? settings2.radio.url : null : null;
      return {
        settings: {
          ...settings2,
          tv: { ...settings2.tv, blobKey: "" },
          adhan: { blobKey: "" },
          radio: { ...settings2.radio, blobKey: "" },
          tvChannels: settings2.tvChannels.map((ch) => ({ ...ch, blobKey: "" }))
        },
        tvVideoUrl,
        tvChannels,
        radioUrl,
        radioName: settings2.radio.name || "راديو رمضان",
        adhanUrl: settings2.adhan.blobKey ? await ctx.blobs.getUrl(settings2.adhan.blobKey) : null,
        opened: isOpened(settings2),
        isOwner: ctx.viewer?.isOwner === true,
        serverNow: new Date().toISOString()
      };
    }
  }),
  createYard: defineAction({
    description: "ينشئ حوشاً جديداً باسم واحد ويعيد رمزه العام ورمزه السري مرة واحدة.",
    request: object({ name: string2().trim().min(1, "اكتب اسمك أولاً").max(40) }),
    response: object({
      publicCode: string2(),
      secretCode: string2(),
      name: string2(),
      characters: array(characterSchema).max(6)
    }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (settings2.features.maintenanceMode && settings2.maintenance.enabled)
        throw new Error(settings2.maintenance.message);
      if (!settings2.features.createYard)
        throw new Error("إنشاء الأحواش موقوف مؤقتاً.");
      const db = ctx.db();
      let publicCode = randomCode(3);
      for (let i = 0;i < 200; i++) {
        const clashYard = await yardByPublicCode(ctx, publicCode);
        const clashSlug = await db.select({ id: yards.id }).from(yards).where(eq(yards.slug, publicCode.toLowerCase())).limit(1);
        if (!clashYard && !clashSlug.length)
          break;
        publicCode = randomCode(3);
        if (i === 199)
          throw new Error("ازدحمت الرموز لحظة، حاول مرة ثانية.");
      }
      const secret = randomCode(3);
      await db.insert(yards).values({
        publicCode,
        secretHash: await hashSecret(secret),
        secretPlain: secret,
        name: args.name,
        character: JSON.stringify([DEFAULT_CHARACTER])
      });
      ctx.invalidateQueries();
      return {
        publicCode,
        secretCode: `${publicCode}-${secret}`,
        name: args.name,
        characters: [DEFAULT_CHARACTER]
      };
    }
  }),
  getYard: defineAction({
    description: "يعرض حوشاً برمزه العام مع كراتينه المغلقة (المباركات بعد الفتح فقط).",
    request: object({ code: string2().trim().min(3).max(20) }),
    response: object({ yard: yardOutSchema.nullable() }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      let yard = await yardByPublicCode(ctx, args.code);
      if (!yard) {
        const rows = await ctx.db().select().from(yards).where(eq(yards.slug, args.code.trim().toLowerCase())).limit(1);
        yard = rows[0] ?? null;
      }
      return { yard: yard ? await yardOut(ctx, yard, settings2) : null };
    }
  }),
  checkSlug: defineAction({
    description: "يفحص توفر رابط مختصر باسم صاحب الحوش قبل حجزه.",
    request: object({ slug: string2().trim().min(3).max(24) }),
    response: object({ available: boolean2(), reason: string2() }),
    async handler(ctx, args) {
      const slug = args.slug.trim().toLowerCase();
      const check = validateSlug(slug);
      if (check)
        return { available: false, reason: check };
      const rows = await ctx.db().select({ id: yards.id }).from(yards).where(eq(yards.slug, slug)).limit(1);
      return rows.length ? { available: false, reason: "الرابط محجوز لحوش ثاني، جرّب غيره." } : { available: true, reason: "الرابط متاح ✓" };
    }
  }),
  setSlug: defineAction({
    description: "يحجز صاحب الحوش رابطاً مختصراً باسمه بالرمز السري، والرمز القديم يبقى يعمل.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      slug: string2().trim().min(3).max(24)
    }),
    response: object({ slug: string2() }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.customSlug)
        throw new Error("رابط الاسم موقوف حالياً.");
      const slug = args.slug.trim().toLowerCase();
      const check = validateSlug(slug);
      if (check)
        throw new Error(check);
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      const db = ctx.db();
      const rows = await db.select({ id: yards.id }).from(yards).where(eq(yards.slug, slug)).limit(1);
      if (rows.length && rows[0]?.id !== yard.id)
        throw new Error("الرابط محجوز لحوش ثاني، جرّب غيره.");
      const codeClash = await yardByPublicCode(ctx, slug.toUpperCase());
      if (codeClash && codeClash.id !== yard.id)
        throw new Error("هالرابط يطابق رمز حوش ثاني، اختر غيره.");
      await db.update(yards).set({ slug }).where(eq(yards.id, yard.id));
      ctx.invalidateQueries();
      return { slug };
    }
  }),
  setSecurityQuestion: defineAction({
    description: "يضبط صاحب الحوش سؤال أمان لاسترجاع رمزه بالرمز السري الحالي.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      question: string2().trim().min(3).max(120),
      answer: string2().trim().min(2).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.securityRecovery)
        throw new Error("استرجاع الرمز بسؤال الأمان موقوف حالياً.");
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      await ctx.db().update(yards).set({
        securityQuestion: args.question,
        securityAnswerHash: await hashSecret(args.answer.trim().toLowerCase())
      }).where(eq(yards.id, yard.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  securityQuestionFor: defineAction({
    description: "يعيد سؤال أمان حوش برمزه العام أو رابطه لبدء الاسترجاع.",
    request: object({ code: string2().trim().min(3).max(24) }),
    response: object({ question: string2().nullable(), publicCode: string2().nullable() }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.securityRecovery)
        return { question: null, publicCode: null };
      let yard = await yardByPublicCode(ctx, args.code);
      if (!yard) {
        const rows = await ctx.db().select().from(yards).where(eq(yards.slug, args.code.trim().toLowerCase())).limit(1);
        yard = rows[0] ?? null;
      }
      if (!yard || !yard.securityQuestion)
        return { question: null, publicCode: null };
      return { question: yard.securityQuestion, publicCode: yard.publicCode };
    }
  }),
  recoverWithSecurity: defineAction({
    description: "يسترجع صاحب الحوش دخوله بإجابة سؤال الأمان ويصدر رمزاً سرياً جديداً، مع حد محاولات صارم.",
    request: object({
      code: string2().trim().min(3).max(24),
      answer: string2().trim().min(1).max(80)
    }),
    response: object({ secretCode: string2().nullable(), error: string2() }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.securityRecovery)
        return { secretCode: null, error: "الاسترجاع موقوف حالياً." };
      const db = ctx.db();
      let yard = await yardByPublicCode(ctx, args.code);
      if (!yard) {
        const rows = await db.select().from(yards).where(eq(yards.slug, args.code.trim().toLowerCase())).limit(1);
        yard = rows[0] ?? null;
      }
      if (!yard || !yard.securityAnswerHash) {
        return { secretCode: null, error: "ما فيه سؤال أمان مضبوط لهالحوش." };
      }
      await db.insert(secretAttempts).values({ publicCode: yard.publicCode }).catch(() => {});
      const since = Date.now() - SECRET_WINDOW_MS;
      const failures = await db.select({ n: sql`count(*)` }).from(secretAttempts).where(sql`${secretAttempts.publicCode} = ${yard.publicCode} AND ${secretAttempts.attemptedAt} > ${since}`);
      const failureCount = failures[0]?.n ?? 0;
      if (failureCount > SECRET_MAX_FAILURES) {
        await new Promise((resolve) => setTimeout(resolve, 4000));
        return { secretCode: null, error: "محاولات كثيرة، انتظر ربع ساعة وحاول مرة ثانية." };
      }
      if (failureCount >= 3)
        await new Promise((resolve) => setTimeout(resolve, 1500));
      const hash = await hashSecret(args.answer.trim().toLowerCase());
      if (hash !== yard.securityAnswerHash) {
        return { secretCode: null, error: "إجابة سؤال الأمان غير صحيحة." };
      }
      await db.delete(secretAttempts).where(eq(secretAttempts.publicCode, yard.publicCode)).catch(() => {});
      const secret = randomCode(3);
      await db.update(yards).set({ secretHash: await hashSecret(secret), secretPlain: secret }).where(eq(yards.id, yard.id));
      ctx.invalidateQueries();
      return { secretCode: `${yard.publicCode}-${secret}`, error: "" };
    }
  }),
  ownerYard: defineAction({
    description: "يستعيد دخول صاحب الحوش برمزه السري ويعيد حوشه.",
    request: object({ secretCode: string2().trim().min(6).max(40) }),
    response: object({ yard: yardOutSchema.nullable() }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      const yard = await yardBySecret(ctx, args.secretCode);
      return { yard: yard ? await yardOut(ctx, yard, settings2) : null };
    }
  }),
  updateCharacter: defineAction({
    description: "يحدّث شخصيات الحوش (حتى ست) بالرمز السري.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      characters: array(characterSchema).max(6)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      await ctx.db().update(yards).set({ character: JSON.stringify(args.characters) }).where(eq(yards.id, yard.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  renameYard: defineAction({
    description: "يغيّر اسم الحوش بالرمز السري.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      name: string2().trim().min(1, "اكتب الاسم الجديد").max(40)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      await ctx.db().update(yards).set({ name: args.name }).where(eq(yards.id, yard.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteYard: defineAction({
    description: "يحذف الحوش وكل كراتينه نهائياً بالرمز السري.",
    request: object({ secretCode: string2().trim().min(6).max(40) }),
    response: okResponse,
    async handler(ctx, args) {
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      const db = ctx.db();
      await deleteYardBlobs(ctx, yard.id);
      await db.delete(cartons).where(eq(cartons.yardId, yard.id));
      await db.delete(yards).where(eq(yards.id, yard.id));
      await db.delete(secretAttempts).where(eq(secretAttempts.publicCode, yard.publicCode));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  addCarton: defineAction({
    description: "يضيف زائر كرتون تمر بمباركة مخفية إلى حوش برمزه العام.",
    request: object({
      code: string2().trim().min(3).max(24),
      typeId: string2().min(1).max(40),
      senderName: string2().trim().max(40),
      hideName: boolean2(),
      message: string2().trim().min(1, "اكتب مباركتك").max(500),
      visitorToken: string2().min(8).max(80),
      season: _enum(["ramadan", "eid"]).default("ramadan"),
      voice: object({
        dataBase64: string2().min(100).max(2200000),
        mimeType: _enum(["audio/webm", "audio/mp4", "audio/mpeg", "audio/ogg", "audio/wav", "audio/x-m4a"]),
        durationSec: number2().min(1).max(30)
      }).nullable().default(null),
      drawing: object({ dataBase64: string2().min(100).max(1400000) }).nullable().default(null),
      wrapColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
      ribbonColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
      handwriting: object({ dataBase64: string2().min(100).max(1400000) }).nullable().default(null),
      messageColor: string2().regex(/^(#[0-9a-fA-F]{6})?$/).default(""),
      signature: object({
        dataBase64: string2().min(100).max(700000),
        mimeType: _enum(["audio/webm", "audio/mp4", "audio/mpeg", "audio/ogg", "audio/wav", "audio/x-m4a"]),
        durationSec: number2().min(1).max(5)
      }).nullable().default(null)
    }),
    response: object({ cartonId: number2(), total: number2(), golden: boolean2() }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (settings2.features.maintenanceMode && settings2.maintenance.enabled)
        throw new Error(settings2.maintenance.message);
      if (args.season === "eid") {
        if (!settings2.features.eidMode)
          throw new Error("وضع العيد مو مفعّل حالياً.");
        if (!isOpened(settings2))
          throw new Error("كراتين العيد تبدأ بعد فتح كراتين رمضان.");
        if (cartonOpened(settings2, "eid"))
          throw new Error("انفتحت كراتين العيد خلاص، كل عام وأنتم بخير.");
      } else if (isOpened(settings2)) {
        throw new Error("انفتحت كراتين رمضان خلاص، جرّب كرتون العيد إذا كان مفعّلاً.");
      }
      if (args.voice && !settings2.features.voiceGreeting) {
        throw new Error("المباركة الصوتية موقوفة حالياً، اكتب مباركتك نصاً.");
      }
      if (args.drawing && !settings2.features.drawingCarton) {
        throw new Error("الرسم داخل الكرتون موقوف حالياً.");
      }
      if (args.handwriting && !settings2.features.handwriting) {
        throw new Error("المباركة بخط اليد موقوفة حالياً.");
      }
      if (args.signature && !settings2.features.voiceSignature) {
        throw new Error("التوقيع الصوتي موقوف حالياً.");
      }
      const type = settings2.cartonTypes.find((t) => t.id === args.typeId && t.enabled);
      if (!type)
        throw new Error("اختر نوع كرتون متاحاً.");
      if (!settings2.features.newGifts && ["maamoul", "coffee", "bakhoor", "stuffed", "samosa", "luqaimat"].includes(args.typeId)) {
        throw new Error("الهدايا الجديدة موقوفة حالياً.");
      }
      if (!args.hideName && !args.senderName)
        throw new Error("اكتب اسمك أو اختر إخفاء الاسم.");
      let yard = await yardByPublicCode(ctx, args.code);
      if (!yard) {
        const rows = await ctx.db().select().from(yards).where(eq(yards.slug, args.code.trim().toLowerCase())).limit(1);
        yard = rows[0] ?? null;
      }
      if (!yard)
        throw new Error("ما لقينا حوشاً بهذا الرمز.");
      const db = ctx.db();
      const mine = await db.select({ n: sql`count(*)` }).from(cartons).where(sql`${cartons.yardId} = ${yard.id} AND ${cartons.visitorToken} = ${args.visitorToken}`);
      if ((mine[0]?.n ?? 0) >= settings2.maxPerVisitor) {
        throw new Error("حطّيت كراتينك كاملة في هالحوش، يعطيك العافية.");
      }
      const recent = await db.select({ n: sql`count(*)` }).from(cartons).where(sql`${cartons.visitorToken} = ${args.visitorToken} AND ${cartons.createdAt} > ${Date.now() - 60000}`);
      if ((recent[0]?.n ?? 0) >= 3)
        throw new Error("على مهلك شوي، انتظر دقيقة وحاول مرة ثانية.");
      const totalRows = await db.select({ n: sql`count(*)` }).from(cartons).where(eq(cartons.yardId, yard.id));
      const total = totalRows[0]?.n ?? 0;
      if (total >= settings2.maxPerYard)
        throw new Error("امتلأ الحوش كراتين، ما عاد فيه مكان.");
      const golden = settings2.features.goldenCarton && Math.random() < 0.12;
      let voiceBlobKey = null;
      if (args.voice) {
        const binary = atob(args.voice.dataBase64);
        if (binary.length > 1600000)
          throw new Error("التسجيل كبير، قصّره لأقل من ٣٠ ثانية.");
        const bytes = new Uint8Array(binary.length);
        for (let i = 0;i < binary.length; i++)
          bytes[i] = binary.charCodeAt(i);
        voiceBlobKey = `voice-${yard.id}-${Date.now().toString(36)}-${randomCode(6).toLowerCase()}`;
        await ctx.blobs.put(voiceBlobKey, bytes, { contentType: args.voice.mimeType });
      }
      let drawingBlobKey = null;
      if (args.drawing) {
        const binary = atob(args.drawing.dataBase64);
        if (binary.length > 1e6)
          throw new Error("الرسمة كبيرة، امسح وحاول برسمة أبسط.");
        const bytes = new Uint8Array(binary.length);
        for (let i = 0;i < binary.length; i++)
          bytes[i] = binary.charCodeAt(i);
        drawingBlobKey = `drawing-${yard.id}-${Date.now().toString(36)}-${randomCode(6).toLowerCase()}`;
        await ctx.blobs.put(drawingBlobKey, bytes, { contentType: "image/png" });
      }
      let handwritingBlobKey = null;
      if (args.handwriting) {
        const binary = atob(args.handwriting.dataBase64);
        if (binary.length > 1e6)
          throw new Error("بطاقة خط اليد كبيرة، امسح وحاول أبسط.");
        const bytes = new Uint8Array(binary.length);
        for (let i = 0;i < binary.length; i++)
          bytes[i] = binary.charCodeAt(i);
        handwritingBlobKey = `hand-${yard.id}-${Date.now().toString(36)}-${randomCode(6).toLowerCase()}`;
        await ctx.blobs.put(handwritingBlobKey, bytes, { contentType: "image/png" });
      }
      let signatureVoiceBlobKey = null;
      if (args.signature) {
        const binary = atob(args.signature.dataBase64);
        if (binary.length > 500000)
          throw new Error("التوقيع الصوتي كبير، قصّره لأقل من ٥ ثوانٍ.");
        const bytes = new Uint8Array(binary.length);
        for (let i = 0;i < binary.length; i++)
          bytes[i] = binary.charCodeAt(i);
        signatureVoiceBlobKey = `sig-${yard.id}-${Date.now().toString(36)}-${randomCode(6).toLowerCase()}`;
        await ctx.blobs.put(signatureVoiceBlobKey, bytes, { contentType: args.signature.mimeType });
      }
      const [inserted] = await db.insert(cartons).values({
        yardId: yard.id,
        typeId: args.typeId,
        senderName: args.senderName,
        hideName: args.hideName ? 1 : 0,
        message: args.message,
        visitorToken: args.visitorToken,
        golden: golden ? 1 : 0,
        voiceBlobKey,
        voiceMime: args.voice?.mimeType ?? null,
        season: args.season,
        drawingBlobKey,
        wrapColor: settings2.features.cartonWrap ? args.wrapColor : "",
        ribbonColor: settings2.features.cartonWrap ? args.ribbonColor : "",
        handwritingBlobKey,
        messageColor: settings2.features.messageColor ? args.messageColor : "",
        signatureVoiceBlobKey,
        signatureVoiceMime: args.signature?.mimeType ?? null
      }).returning({ id: cartons.id });
      if (!inserted)
        throw new Error("ما انحفظ الكرتون، حاول مرة ثانية.");
      ctx.invalidateQueries();
      return { cartonId: inserted.id, total: total + 1, golden };
    }
  }),
  myCartons: defineAction({
    description: "كراتين المرسل نفسه من جهازه (برمز زائره) دون كشف مباركاته لغيره.",
    request: object({ visitorToken: string2().min(8).max(80) }),
    response: object({
      cartons: array(object({
        id: number2(),
        yardName: string2(),
        yardCode: string2(),
        typeId: string2(),
        season: string2(),
        golden: boolean2(),
        thanks: boolean2(),
        opened: boolean2(),
        message: string2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.senderPage)
        return { cartons: [] };
      const db = ctx.db();
      const rows = await db.select().from(cartons).where(eq(cartons.visitorToken, args.visitorToken)).orderBy(desc(cartons.id)).limit(100);
      const yardIds = [...new Set(rows.map((r) => r.yardId))];
      const yards2 = yardIds.length ? await db.select().from(yards).where(sql`${yards.id} IN (${sql.join(yardIds.map((id) => sql`${id}`), sql`, `)})`) : [];
      const byId = new Map(yards2.map((y) => [y.id, y]));
      return {
        cartons: rows.filter((r) => byId.has(r.yardId)).map((r) => ({
          id: r.id,
          yardName: byId.get(r.yardId).name,
          yardCode: byId.get(r.yardId).publicCode,
          typeId: r.typeId,
          season: r.season,
          golden: r.golden === 1,
          thanks: r.thanks === 1,
          opened: cartonOpened(settings2, r.season),
          message: r.message,
          createdAt: r.createdAt.toISOString()
        }))
      };
    }
  }),
  getWeather: defineAction({
    description: "طقس مدينة الحوش الحقيقي الحالي (مخزّن مؤقتاً ساعة) ليعكسه المشهد.",
    request: object({ city: string2().trim().min(1).max(40) }),
    response: object({
      weather: object({
        city: string2(),
        temperature: number2().nullable(),
        description: string2(),
        kind: _enum(["rain", "cloud", "dust", "sun"]),
        asOf: string2()
      }).nullable()
    }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.yardWeather)
        return { weather: null };
      const db = ctx.db();
      const cacheKey = `weather:${args.city}`;
      const cachedRows = await db.select().from(settings).where(eq(settings.key, cacheKey));
      const cachedRaw = cachedRows[0]?.value;
      if (cachedRaw) {
        try {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.at < 60 * 60000) {
            return { weather: cached.weather };
          }
        } catch {}
      }
      try {
        const result = await ctx.tool.weather(`${args.city} السعودية`, { language_code: "ar" });
        const content = result.content;
        const conditions = content && typeof content === "object" ? content.conditions : null;
        if (!conditions)
          return { weather: null };
        const c = conditions;
        const desc = c.description ?? "";
        if ((!desc || /^unknown$/i.test(desc.trim())) && typeof c.temperature !== "number")
          return { weather: null };
        const kind = /مطر|رعد|rain|thunder|shower/i.test(desc) ? "rain" : /غبار|عاصفة رملية|dust|sand/i.test(desc) ? "dust" : /غائم|غيوم|cloud|overcast/i.test(desc) ? "cloud" : "sun";
        const weather = {
          city: args.city,
          temperature: c.temperature ?? null,
          description: desc,
          kind,
          asOf: new Date().toISOString()
        };
        await db.insert(settings).values({ key: cacheKey, value: JSON.stringify({ at: Date.now(), weather }) }).onConflictDoUpdate({
          target: settings.key,
          set: { value: JSON.stringify({ at: Date.now(), weather }) }
        });
        return { weather };
      } catch {
        return { weather: null };
      }
    }
  }),
  updateDecor: defineAction({
    description: "يحدّث ألوان تزيين الحوش (السجادة والفوانيس والزينة) بالرمز السري.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      decor: decorSchema
    }),
    response: okResponse,
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.yardDecor && !settings2.features.homeItems && !settings2.features.houseNameBoard && !settings2.features.yardFonts && !settings2.features.yardThemes && !settings2.features.yardWeather && !settings2.features.senderNamesToggle && !settings2.features.welcomeMessage && !settings2.features.doorColor)
        throw new Error("تزيين الحوش موقوف حالياً.");
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      await ctx.db().update(yards).set({ decor: JSON.stringify(args.decor) }).where(eq(yards.id, yard.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  thankCarton: defineAction({
    description: "يرسل صاحب الحوش قلب شكر لمرسل كرتون انفتح، بالرمز السري.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      cartonId: number2().int().positive()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.thanksReply)
        throw new Error("رد الشكر موقوف حالياً.");
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      const db = ctx.db();
      const rows = await db.select().from(cartons).where(eq(cartons.id, args.cartonId)).limit(1);
      const carton = rows[0];
      if (!carton || carton.yardId !== yard.id)
        throw new Error("ما لقينا هالكرتون في حوشك.");
      if (!cartonOpened(settings2, carton.season))
        throw new Error("الكرتون ما انفتح بعد.");
      await db.update(cartons).set({ thanks: 1 }).where(eq(cartons.id, args.cartonId));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  toggleFavorite: defineAction({
    description: "يعلّم صاحب الحوش مباركة مفضلة بنجمة بعد الفتح أو يزيلها، بالرمز السري.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      cartonId: number2().int().positive()
    }),
    response: object({ favorite: boolean2() }),
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.favoriteStar)
        throw new Error("نجمة المفضلة موقوفة حالياً.");
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      const db = ctx.db();
      const rows = await db.select().from(cartons).where(eq(cartons.id, args.cartonId)).limit(1);
      const carton = rows[0];
      if (!carton || carton.yardId !== yard.id)
        throw new Error("ما لقينا هالكرتون في حوشك.");
      if (!cartonOpened(settings2, carton.season))
        throw new Error("الكرتون ما انفتح بعد.");
      const favorite = carton.favorite !== 1;
      await db.update(cartons).set({ favorite: favorite ? 1 : 0 }).where(eq(cartons.id, args.cartonId));
      ctx.invalidateQueries();
      return { favorite };
    }
  }),
  sendContact: defineAction({
    description: "يرسل زائر ملاحظة لصاحب الموقع عبر نموذج التواصل، مع حد لمنع السبام.",
    request: object({
      name: string2().trim().max(60).default(""),
      message: string2().trim().min(3, "اكتب ملاحظتك").max(1000),
      visitorToken: string2().min(8).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.contactForm)
        throw new Error("نموذج التواصل موقوف حالياً.");
      const db = ctx.db();
      const recent = await db.select({ n: sql`count(*)` }).from(contactMessages).where(sql`${contactMessages.visitorToken} = ${args.visitorToken} AND ${contactMessages.createdAt} > ${Date.now() - 10 * 60000}`);
      if ((recent[0]?.n ?? 0) >= 3)
        throw new Error("وصلتنا ملاحظاتك، انتظر شوي قبل إرسال المزيد.");
      await db.insert(contactMessages).values({
        name: args.name,
        message: args.message,
        visitorToken: args.visitorToken
      });
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  setVoiceInvite: defineAction({
    description: "يسجل صاحب الحوش دعوة صوتية ترافق رابط حوشه أو يحذفها، بالرمز السري.",
    request: object({
      secretCode: string2().trim().min(6).max(40),
      voice: object({
        dataBase64: string2().min(100).max(2200000),
        mimeType: _enum(["audio/webm", "audio/mp4", "audio/mpeg", "audio/ogg", "audio/wav", "audio/x-m4a"]),
        durationSec: number2().min(1).max(30)
      }).nullable()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const settings2 = await loadSettings(ctx);
      if (!settings2.features.voiceInvite)
        throw new Error("الدعوة الصوتية موقوفة حالياً.");
      const yard = await yardBySecret(ctx, args.secretCode);
      if (!yard)
        throw new Error("الرمز السري غير صحيح.");
      const db = ctx.db();
      if (!args.voice) {
        await db.update(yards).set({ inviteVoiceBlobKey: null, inviteVoiceMime: null }).where(eq(yards.id, yard.id));
        ctx.invalidateQueries();
        return { ok: true };
      }
      const binary = atob(args.voice.dataBase64);
      if (binary.length > 1600000)
        throw new Error("التسجيل كبير، قصّره لأقل من ٣٠ ثانية.");
      const bytes = new Uint8Array(binary.length);
      for (let i = 0;i < binary.length; i++)
        bytes[i] = binary.charCodeAt(i);
      const key = `invite-${yard.id}-${Date.now().toString(36)}-${randomCode(6).toLowerCase()}`;
      await ctx.blobs.put(key, bytes, { contentType: args.voice.mimeType });
      await db.update(yards).set({ inviteVoiceBlobKey: key, inviteVoiceMime: args.voice.mimeType }).where(eq(yards.id, yard.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminOverview: defineAction({
    description: "للإدارة: كل الأحواش والكراتين ببياناتها الوصفية؛ محتوى كراتين حوش بعينه عبر adminYardCartons.",
    request: object({}),
    response: object({
      opened: boolean2(),
      yards: array(object({
        id: number2(),
        publicCode: string2(),
        name: string2(),
        createdAt: string2(),
        cartonCount: number2(),
        slug: string2().nullable(),
        badge: boolean2(),
        premiumDecor: boolean2(),
        senders: array(string2())
      })),
      daily: array(object({ date: string2(), yards: number2(), cartons: number2() })),
      cartons: array(object({
        id: number2(),
        yardId: number2(),
        yardName: string2(),
        typeId: string2(),
        senderName: string2(),
        hideName: boolean2(),
        message: string2().nullable(),
        golden: boolean2(),
        hasVoice: boolean2(),
        thanks: boolean2(),
        season: string2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx);
      if (settings2.features.autoBackup) {
        const todayKey = `backup:${new Date().toISOString().slice(0, 10)}`;
        const existing = await ctx.db().select({ key: settings.key }).from(settings).where(eq(settings.key, todayKey)).limit(1);
        if (!existing.length)
          await makeBackup(ctx, true).catch(() => null);
      }
      const opened = isOpened(settings2);
      const db = ctx.db();
      const yardRows = await db.select().from(yards).orderBy(desc(yards.id));
      const cartonRows = await db.select().from(cartons).orderBy(desc(cartons.id));
      const nameById = new Map(yardRows.map((y) => [y.id, y.name]));
      const countByYard = new Map;
      const sendersByYard = new Map;
      const decorByYard = new Map(yardRows.map((y) => [y.id, parseDecor(y.decor)]));
      const nameVisible = (c) => !c.hideName && (cartonOpened(settings2, c.season) || settings2.features.senderNamesToggle && (decorByYard.get(c.yardId)?.showSenderNames ?? false));
      for (const c of cartonRows) {
        countByYard.set(c.yardId, (countByYard.get(c.yardId) ?? 0) + 1);
        if (nameVisible(c) && c.senderName) {
          const set = sendersByYard.get(c.yardId) ?? new Set;
          set.add(c.senderName);
          sendersByYard.set(c.yardId, set);
        }
      }
      return {
        opened,
        yards: yardRows.map((y) => ({
          id: y.id,
          publicCode: y.publicCode,
          name: y.name,
          createdAt: y.createdAt.toISOString(),
          cartonCount: countByYard.get(y.id) ?? 0,
          slug: y.slug ?? null,
          badge: y.badge === 1,
          premiumDecor: y.premiumDecor === 1,
          senders: [...sendersByYard.get(y.id) ?? []]
        })),
        daily: (() => {
          const days = [];
          for (let i = 13;i >= 0; i--) {
            const d = new Date(Date.now() - i * 86400000);
            const key = d.toISOString().slice(0, 10);
            days.push({
              date: key,
              yards: yardRows.filter((y) => y.createdAt.toISOString().slice(0, 10) === key).length,
              cartons: cartonRows.filter((c) => c.createdAt.toISOString().slice(0, 10) === key).length
            });
          }
          return days;
        })(),
        cartons: cartonRows.slice(0, 200).map((c) => {
          const released = cartonOpened(settings2, c.season);
          return {
            id: c.id,
            yardId: c.yardId,
            yardName: nameById.get(c.yardId) ?? "—",
            typeId: c.typeId,
            senderName: nameVisible(c) ? c.senderName : "اسم مخفي",
            hideName: c.hideName === 1,
            message: released ? c.message : null,
            golden: c.golden === 1,
            hasVoice: Boolean(c.voiceBlobKey),
            thanks: c.thanks === 1,
            season: c.season,
            createdAt: c.createdAt.toISOString()
          };
        })
      };
    }
  }),
  adminRevealSecret: defineAction({
    description: "للإدارة المحمية فقط: يظهر الرمز السري الكامل لحوش واحد لمساعدة من نسي رمزه.",
    request: object({ id: number2().int().positive() }),
    response: object({ secretCode: string2().nullable() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db();
      const rows = await db.select().from(yards).where(eq(yards.id, args.id)).limit(1);
      const yard = rows[0];
      if (!yard)
        throw new Error("ما لقينا هالحوش.");
      let secret = yard.secretPlain && await hashSecret(yard.secretPlain) === yard.secretHash ? yard.secretPlain.toUpperCase() : null;
      if (!secret) {
        secret = await recoverSecretFromHash(yard.secretHash, yard.publicCode);
        if (secret)
          await db.update(yards).set({ secretPlain: secret }).where(eq(yards.id, yard.id));
      }
      return { secretCode: secret ? `${yard.publicCode}-${secret}` : null };
    }
  }),
  adminYardCartons: defineAction({
    description: "للإدارة المحمية فقط: كراتين حوش واحد بمحتواها الكامل (التهنئة والصوت والرسمة وخط اليد) لمتابعة المحتوى وحذف المسيء؛ تبقى مخفية عن صاحب الحوش والزوار حتى الفتح.",
    request: object({ yardId: number2().int().positive() }),
    response: object({
      yardName: string2(),
      cartons: array(object({
        id: number2(),
        typeId: string2(),
        typeName: string2(),
        senderName: string2(),
        hideName: boolean2(),
        message: string2(),
        golden: boolean2(),
        season: string2(),
        favorite: boolean2(),
        thanks: boolean2(),
        voiceUrl: string2().nullable(),
        drawingUrl: string2().nullable(),
        handwritingUrl: string2().nullable(),
        signatureUrl: string2().nullable(),
        createdAt: string2()
      }))
    }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db();
      const yardRows = await db.select().from(yards).where(eq(yards.id, args.yardId)).limit(1);
      const yard = yardRows[0];
      if (!yard)
        throw new Error("ما لقينا هالحوش — يمكن انحذف، حدّث القائمة.");
      const settings2 = await loadSettings(ctx);
      const rows = await db.select().from(cartons).where(eq(cartons.yardId, yard.id)).orderBy(desc(cartons.id));
      const cartonsOut = await Promise.all(rows.map(async (c) => ({
        id: c.id,
        typeId: c.typeId,
        typeName: settings2.cartonTypes.find((t) => t.id === c.typeId)?.label ?? c.typeId,
        senderName: c.senderName,
        hideName: c.hideName === 1,
        message: c.message,
        golden: c.golden === 1,
        season: c.season,
        favorite: c.favorite === 1,
        thanks: c.thanks === 1,
        voiceUrl: c.voiceBlobKey ? await ctx.blobs.getUrl(c.voiceBlobKey) : null,
        drawingUrl: c.drawingBlobKey ? await ctx.blobs.getUrl(c.drawingBlobKey) : null,
        handwritingUrl: c.handwritingBlobKey ? await ctx.blobs.getUrl(c.handwritingBlobKey) : null,
        signatureUrl: c.signatureVoiceBlobKey ? await ctx.blobs.getUrl(c.signatureVoiceBlobKey) : null,
        createdAt: c.createdAt.toISOString()
      })));
      return { yardName: yard.name, cartons: cartonsOut };
    }
  }),
  adminSettings: defineAction({
    description: "للإدارة: الإعدادات الخام كما حُفظت، دون تطبيق جدولة الميزات، لتعبئة نماذج الإدارة.",
    request: object({}),
    response: object({ settings: siteSettingsSchema }),
    async handler(ctx) {
      requireOwner(ctx);
      return { settings: await loadSettings(ctx, true) };
    }
  }),
  adminSaveSettings: defineAction({
    description: "للإدارة: يحفظ نصوص الموقع وموعد الفتح وأنواع الكراتين ومفاتيح الميزات.",
    request: object({ settings: siteSettingsSchema }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const current = await loadSettings(ctx, true);
      await saveSettings(ctx, { ...args.settings, cartonTypesVersion: 2, tv: current.tv, adhan: current.adhan, tvChannels: current.tvChannels, radio: current.radio, menuOrder: current.menuOrder });
      return { ok: true };
    }
  }),
  adminSaveMenuOrder: defineAction({
    description: "للإدارة: يحفظ ترتيب قوائم وأقسام الموقع فوراً كما رتّبه المدير بالرفع والإنزال.",
    request: object({ menuOrder: object({
      home: array(string2().max(40)).max(20).default([]),
      manage: array(string2().max(40)).max(20).default([]),
      yard: array(string2().max(40)).max(20).default([]),
      nav: array(string2().max(40)).max(20).default([]),
      footer: array(string2().max(40)).max(20).default([])
    }) }),
    response: object({ ok: literal(true), menuOrder: object({
      home: array(string2()), manage: array(string2()), yard: array(string2()),
      nav: array(string2()), footer: array(string2())
    }) }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const menuOrder = normalizeMenuOrder(args.menuOrder);
      const current = await loadSettings(ctx, true);
      await saveSettings(ctx, { ...current, menuOrder });
      return { ok: true, menuOrder };
    }
  }),
  adminUploadTvVideo: defineAction({
    description: "للإدارة: يرفع ملف فيديو ويضيفه لقائمة تشغيل شاشة تلفاز المشهد (حتى ٢٠ ميجا).",
    request: object({
      name: string2().trim().max(60).default(""),
      dataBase64: string2().min(100).max(28000000),
      mimeType: _enum(["video/mp4", "video/webm", "video/quicktime", "video/x-m4v"])
    }),
    response: object({ url: string2() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const binary = atob(args.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0;i < binary.length; i++)
        bytes[i] = binary.charCodeAt(i);
      if (bytes.length > 20 * 1024 * 1024)
        throw new Error("الفيديو أكبر من ٢٠ ميجا، صغّره وحاول مرة ثانية.");
      const settings2 = await loadSettings(ctx, true);
      if (settings2.tvChannels.length >= 10)
        throw new Error("الحد الأقصى ١٠ فيديوهات في القائمة، احذف فيديو أولاً.");
      const key = `tv-video-${Date.now().toString(36)}`;
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      await saveSettings(ctx, {
        ...settings2,
        tv: { ...settings2.tv, enabled: true },
        tvChannels: [...settings2.tvChannels, {
          id: `vid-${Date.now().toString(36)}`,
          name: args.name || `فيديو ${settings2.tvChannels.length + 1}`,
          source: "upload", url: "", blobKey: key, enabled: true
        }]
      });
      return { url: await ctx.blobs.getUrl(key) };
    }
  }),
  adminSetTvVideoUrl: defineAction({
    description: "للإدارة: يضيف رابط فيديو مباشر (mp4/webm) أو مساراً نسبياً مثل /videos/clip.mp4 لقائمة تشغيل شاشة التلفاز.",
    request: object({ name: string2().trim().max(60).default(""), url: string2().trim().min(8).max(2000) }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      assertDirectVideoUrl(args.url);
      const settings2 = await loadSettings(ctx, true);
      if (settings2.tvChannels.length >= 10)
        throw new Error("الحد الأقصى ١٠ فيديوهات في القائمة، احذف فيديو أولاً.");
      const fileName = args.url.split("/").filter(Boolean).pop() ?? "";
      await saveSettings(ctx, {
        ...settings2,
        tv: { ...settings2.tv, enabled: true },
        tvChannels: [...settings2.tvChannels, {
          id: `vid-${Date.now().toString(36)}`,
          name: args.name || fileName.replace(/\.(mp4|webm|mov|m4v)$/i, "") || `فيديو ${settings2.tvChannels.length + 1}`,
          source: "url", url: args.url, blobKey: "", enabled: true
        }]
      });
      return { ok: true };
    }
  }),
  adminClearTvVideo: defineAction({
    description: "للإدارة: يحذف كل فيديوهات قائمة تشغيل التلفاز ويرجع الشاشة الافتراضية.",
    request: object({}),
    response: okResponse,
    async handler(ctx) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      const keys = [settings2.tv.blobKey, ...settings2.tvChannels.map((ch) => ch.blobKey)].filter((k) => Boolean(k));
      await Promise.all(keys.map((k) => ctx.blobs.delete(k).catch(() => {})));
      await saveSettings(ctx, {
        ...settings2,
        tv: { ...settings2.tv, source: "none", url: "", blobKey: "" },
        tvChannels: []
      });
      return { ok: true };
    }
  }),
  adminToggleTv: defineAction({
    description: "للإدارة: يشغّل أو يوقف ظهور فيديو تلفاز المشهد دون حذفه.",
    request: object({ enabled: boolean2() }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      await saveSettings(ctx, { ...settings2, tv: { ...settings2.tv, enabled: args.enabled } });
      return { ok: true };
    }
  }),
  adminAddTvChannelUrl: defineAction({
    description: "للإدارة: يضيف فيديو لقائمة تشغيل التلفاز برابط مباشر أو مسار /videos/ (حتى ١٠ فيديوهات).",
    request: object({ name: string2().trim().min(1).max(60), url: string2().trim().min(8).max(2000) }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      assertDirectVideoUrl(args.url);
      const settings2 = await loadSettings(ctx, true);
      if (settings2.tvChannels.length >= 10)
        throw new Error("الحد الأقصى ١٠ فيديوهات في القائمة، احذف فيديو أولاً.");
      await saveSettings(ctx, { ...settings2, tvChannels: [
        ...settings2.tvChannels,
        { id: `vid-${Date.now().toString(36)}`, name: args.name, source: "url", url: args.url, blobKey: "", enabled: true }
      ] });
      return { ok: true };
    }
  }),
  adminUploadTvChannel: defineAction({
    description: "للإدارة: يرفع ملف فيديو ويضيفه لقائمة تشغيل التلفاز (حتى ٢٠ ميجا).",
    request: object({
      name: string2().trim().min(1).max(60),
      dataBase64: string2().min(100).max(28000000),
      mimeType: _enum(["video/mp4", "video/webm", "video/quicktime", "video/x-m4v"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      if (settings2.tvChannels.length >= 10)
        throw new Error("الحد الأقصى ١٠ فيديوهات في القائمة، احذف فيديو أولاً.");
      const binary = atob(args.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0;i < binary.length; i++)
        bytes[i] = binary.charCodeAt(i);
      if (bytes.length > 20 * 1024 * 1024)
        throw new Error("الفيديو أكبر من ٢٠ ميجا، صغّره وحاول مرة ثانية.");
      const key = `tv-channel-${Date.now().toString(36)}`;
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      await saveSettings(ctx, { ...settings2, tvChannels: [
        ...settings2.tvChannels,
        { id: `vid-${Date.now().toString(36)}`, name: args.name, source: "upload", url: "", blobKey: key, enabled: true }
      ] });
      return { ok: true };
    }
  }),
  adminDeleteTvChannel: defineAction({
    description: "للإدارة: يحذف فيديو من قائمة تشغيل التلفاز وملفه إن كان مرفوعاً.",
    request: object({ id: string2().min(1).max(40) }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      const ch = settings2.tvChannels.find((c) => c.id === args.id);
      if (ch?.blobKey)
        await ctx.blobs.delete(ch.blobKey).catch(() => {});
      await saveSettings(ctx, { ...settings2, tvChannels: settings2.tvChannels.filter((c) => c.id !== args.id) });
      return { ok: true };
    }
  }),
  adminToggleTvChannel: defineAction({
    description: "للإدارة: يفعّل فيديو في قائمة تشغيل التلفاز أو يوقفه دون حذفه.",
    request: object({ id: string2().min(1).max(40), enabled: boolean2() }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      if (!settings2.tvChannels.some((c) => c.id === args.id))
        throw new Error("ما لقينا هالفيديو في القائمة.");
      await saveSettings(ctx, {
        ...settings2,
        tvChannels: settings2.tvChannels.map((c) => c.id === args.id ? { ...c, enabled: args.enabled } : c)
      });
      return { ok: true };
    }
  }),
  adminMoveTvChannel: defineAction({
    description: "للإدارة: يحرّك فيديو في قائمة تشغيل التلفاز خطوة للأعلى أو الأسفل لترتيب التشغيل.",
    request: object({ id: string2().min(1).max(40), direction: union2([literal(-1), literal(1)]) }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      const list = [...settings2.tvChannels];
      const i = list.findIndex((c) => c.id === args.id);
      if (i < 0)
        throw new Error("ما لقينا هالفيديو في القائمة.");
      const j = i + args.direction;
      if (j < 0 || j >= list.length)
        return { ok: true };
      const [item] = list.splice(i, 1);
      if (item)
        list.splice(j, 0, item);
      await saveSettings(ctx, { ...settings2, tvChannels: list });
      return { ok: true };
    }
  }),
  adminSetRadioUrl: defineAction({
    description: "للإدارة: يثبّت رابط صوت مباشر للراديو الرمضاني.",
    request: object({ name: string2().trim().max(60), url: string2().trim().min(8).max(2000) }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      let parsed;
      try {
        parsed = new URL(args.url);
      } catch {
        throw new Error("الرابط غير صحيح.");
      }
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:")
        throw new Error("الرابط لازم يبدأ بـ https.");
      if (!/\.(mp3|m4a|aac|ogg|wav|opus)(\?|#|$)/i.test(parsed.pathname + parsed.search))
        throw new Error("لازم رابط ملف صوت مباشر ينتهي بـ mp3 أو m4a أو ogg.");
      const settings2 = await loadSettings(ctx, true);
      if (settings2.radio.blobKey)
        await ctx.blobs.delete(settings2.radio.blobKey).catch(() => {});
      await saveSettings(ctx, { ...settings2, radio: { name: args.name, source: "url", url: args.url, blobKey: "" } });
      return { ok: true };
    }
  }),
  adminUploadRadio: defineAction({
    description: "للإدارة: يرفع ملف صوت للراديو الرمضاني (حتى ٢٠ ميجا).",
    request: object({
      name: string2().trim().max(60),
      dataBase64: string2().min(100).max(28000000),
      mimeType: _enum(["audio/mpeg", "audio/mp4", "audio/ogg", "audio/wav", "audio/x-m4a", "audio/webm", "audio/aac"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const binary = atob(args.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0;i < binary.length; i++)
        bytes[i] = binary.charCodeAt(i);
      if (bytes.length > 20 * 1024 * 1024)
        throw new Error("ملف الصوت أكبر من ٢٠ ميجا.");
      const settings2 = await loadSettings(ctx, true);
      const key = `radio-${Date.now().toString(36)}`;
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      if (settings2.radio.blobKey && settings2.radio.blobKey !== key)
        await ctx.blobs.delete(settings2.radio.blobKey).catch(() => {});
      await saveSettings(ctx, { ...settings2, radio: { name: args.name, source: "upload", url: "", blobKey: key } });
      return { ok: true };
    }
  }),
  adminClearRadio: defineAction({
    description: "للإدارة: يحذف الراديو الرمضاني وملفه إن كان مرفوعاً.",
    request: object({}),
    response: okResponse,
    async handler(ctx) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      if (settings2.radio.blobKey)
        await ctx.blobs.delete(settings2.radio.blobKey).catch(() => {});
      await saveSettings(ctx, { ...settings2, radio: { name: "", source: "none", url: "", blobKey: "" } });
      return { ok: true };
    }
  }),
  adminUploadAdhan: defineAction({
    description: "للإدارة: يرفع ملف أذان المغرب الذي يشتغل لحظة فتح الكراتين مع المدفع.",
    request: object({
      dataBase64: string2().min(100).max(14000000),
      mimeType: _enum(["audio/mpeg", "audio/mp4", "audio/ogg", "audio/wav", "audio/x-m4a", "audio/webm"])
    }),
    response: object({ url: string2() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const binary = atob(args.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0;i < binary.length; i++)
        bytes[i] = binary.charCodeAt(i);
      if (bytes.length > 10 * 1024 * 1024)
        throw new Error("ملف الأذان أكبر من ١٠ ميجا.");
      const settings2 = await loadSettings(ctx, true);
      const key = `adhan-${Date.now().toString(36)}`;
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      if (settings2.adhan.blobKey)
        await ctx.blobs.delete(settings2.adhan.blobKey).catch(() => {});
      await saveSettings(ctx, { ...settings2, adhan: { blobKey: key } });
      return { url: await ctx.blobs.getUrl(key) };
    }
  }),
  adminClearAdhan: defineAction({
    description: "للإدارة: يحذف ملف أذان المغرب المرفوع.",
    request: object({}),
    response: okResponse,
    async handler(ctx) {
      requireOwner(ctx);
      const settings2 = await loadSettings(ctx, true);
      if (settings2.adhan.blobKey)
        await ctx.blobs.delete(settings2.adhan.blobKey).catch(() => {});
      await saveSettings(ctx, { ...settings2, adhan: { blobKey: "" } });
      return { ok: true };
    }
  }),
  adminSetBadge: defineAction({
    description: "للإدارة: يمنح شارة حوش مميز أو يسحبها.",
    request: object({ id: number2().int().positive(), badge: boolean2() }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      await ctx.db().update(yards).set({ badge: args.badge ? 1 : 0 }).where(eq(yards.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminSetPremiumDecor: defineAction({
    description: "للإدارة: يمنح زينة حوش مميزة خاصة لحوش مختار أو يسحبها.",
    request: object({ id: number2().int().positive(), premiumDecor: boolean2() }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      await ctx.db().update(yards).set({ premiumDecor: args.premiumDecor ? 1 : 0 }).where(eq(yards.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminContactMessages: defineAction({
    description: "للإدارة: رسائل نموذج التواصل من الزوار.",
    request: object({}),
    response: object({
      messages: array(object({
        id: number2(),
        name: string2(),
        message: string2(),
        isRead: boolean2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx) {
      requireOwner(ctx);
      const rows = await ctx.db().select().from(contactMessages).orderBy(desc(contactMessages.id)).limit(100);
      return {
        messages: rows.map((r) => ({
          id: r.id,
          name: r.name,
          message: r.message,
          isRead: r.isRead === 1,
          createdAt: r.createdAt.toISOString()
        }))
      };
    }
  }),
  adminContactAction: defineAction({
    description: "للإدارة: تعليم رسالة تواصل كمقروءة أو حذفها.",
    request: object({ id: number2().int().positive(), action: _enum(["read", "delete"]) }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db();
      if (args.action === "delete") {
        await db.delete(contactMessages).where(eq(contactMessages.id, args.id));
      } else {
        await db.update(contactMessages).set({ isRead: 1 }).where(eq(contactMessages.id, args.id));
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminStorage: defineAction({
    description: "للإدارة: عدد ملفات التخزين وحجمها التقديري ونسبة الاستخدام للتحذير قبل الامتلاء.",
    request: object({}),
    response: object({
      files: number2(),
      estimatedBytes: number2(),
      quotaBytes: number2(),
      percent: number2(),
      breakdown: array(object({ label: string2(), count: number2(), estimatedBytes: number2() }))
    }),
    async handler(ctx) {
      requireOwner(ctx);
      const db = ctx.db();
      const cartonRows = await db.select().from(cartons);
      const yardRows = await db.select().from(yards);
      const settings2 = await loadSettings(ctx, true);
      const groups = [
        ["مباركات صوتية", cartonRows.map((c) => c.voiceBlobKey).filter((k) => Boolean(k)), 400000],
        ["رسوم داخل الكراتين", cartonRows.map((c) => c.drawingBlobKey).filter((k) => Boolean(k)), 250000],
        ["بطاقات خط يد", cartonRows.map((c) => c.handwritingBlobKey).filter((k) => Boolean(k)), 200000],
        ["دعوات صوتية", yardRows.map((y) => y.inviteVoiceBlobKey).filter((k) => Boolean(k)), 400000],
        ["فيديو التلفاز", settings2.tv.blobKey ? [settings2.tv.blobKey] : [], 8000000],
        ["ملف الأذان", settings2.adhan.blobKey ? [settings2.adhan.blobKey] : [], 3000000]
      ];
      const breakdown = [];
      let files = 0;
      let estimatedBytes = 0;
      for (const [label, keys, avg] of groups) {
        let bytes = 0;
        for (const key of keys.slice(0, 400)) {
          let size;
          try {
            const head = await ctx.blobs.head?.(key);
            size = head?.size ?? head?.contentLength;
          } catch {
            size = undefined;
          }
          bytes += typeof size === "number" && size > 0 ? size : avg;
        }
        if (keys.length > 400)
          bytes += (keys.length - 400) * avg;
        files += keys.length;
        estimatedBytes += bytes;
        breakdown.push({ label, count: keys.length, estimatedBytes: bytes });
      }
      const quotaBytes = 500 * 1024 * 1024;
      return {
        files,
        estimatedBytes,
        quotaBytes,
        percent: Math.min(100, Math.round(estimatedBytes / quotaBytes * 1000) / 10),
        breakdown
      };
    }
  }),
  adminBackups: defineAction({
    description: "للإدارة: قائمة النسخ الاحتياطية اليومية الداخلية.",
    request: object({}),
    response: object({
      backups: array(object({
        key: string2(),
        at: string2(),
        yards: number2(),
        cartons: number2()
      }))
    }),
    async handler(ctx) {
      requireOwner(ctx);
      const rows = await ctx.db().select().from(settings).where(sql`${settings.key} LIKE 'backup:%'`);
      const backups = rows.map((r) => {
        try {
          const snap = JSON.parse(r.value);
          return { key: r.key, at: snap.at, yards: snap.yards.length, cartons: snap.cartons.length };
        } catch {
          return { key: r.key, at: r.key.slice(7), yards: 0, cartons: 0 };
        }
      }).sort((a, b) => b.at.localeCompare(a.at));
      return { backups };
    }
  }),
  adminBackupNow: defineAction({
    description: "للإدارة: ينشئ نسخة احتياطية داخلية الآن.",
    request: object({}),
    response: object({ at: string2(), yards: number2(), cartons: number2() }),
    async handler(ctx) {
      requireOwner(ctx);
      const made = await makeBackup(ctx);
      return { at: made.at, yards: made.yards, cartons: made.cartons };
    }
  }),
  adminRestoreBackup: defineAction({
    description: "للإدارة: يستعيد نسخة احتياطية داخلية كاملة (إعدادات وأحواش وكراتين).",
    request: object({ key: string2().min(8).max(60) }),
    response: object({ yards: number2(), cartons: number2() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db();
      const rows = await db.select().from(settings).where(eq(settings.key, args.key)).limit(1);
      if (!rows[0])
        throw new Error("ما لقينا هالنسخة الاحتياطية.");
      const snap = JSON.parse(rows[0].value);
      await makeBackup(ctx).catch(() => null);
      const statements = [
        db.delete(cartons),
        db.delete(yards),
        ...snap.yards.map((y) => db.insert(yards).values({
          id: y.id,
          publicCode: y.publicCode,
          secretHash: y.secretHash,
          secretPlain: y.secretPlain ?? null,
          name: y.name,
          character: y.character,
          decor: y.decor ?? "{}",
          slug: y.slug ?? null,
          badge: y.badge ?? 0,
          premiumDecor: y.premiumDecor ?? 0,
          inviteVoiceBlobKey: y.inviteVoiceBlobKey ?? null,
          inviteVoiceMime: y.inviteVoiceMime ?? null,
          securityQuestion: y.securityQuestion ?? null,
          securityAnswerHash: y.securityAnswerHash ?? null,
          createdAt: new Date(y.createdAt)
        })),
        ...snap.cartons.map((c) => db.insert(cartons).values({
          id: c.id,
          yardId: c.yardId,
          typeId: c.typeId,
          senderName: c.senderName,
          hideName: c.hideName ?? 0,
          message: c.message,
          visitorToken: c.visitorToken,
          golden: c.golden ?? 0,
          voiceBlobKey: c.voiceBlobKey ?? null,
          voiceMime: c.voiceMime ?? null,
          thanks: c.thanks ?? 0,
          season: c.season ?? "ramadan",
          drawingBlobKey: c.drawingBlobKey ?? null,
          wrapColor: c.wrapColor ?? "",
          ribbonColor: c.ribbonColor ?? "",
          handwritingBlobKey: c.handwritingBlobKey ?? null,
          favorite: c.favorite ?? 0,
          messageColor: c.messageColor ?? "",
          signatureVoiceBlobKey: c.signatureVoiceBlobKey ?? null,
          signatureVoiceMime: c.signatureVoiceMime ?? null,
          createdAt: new Date(c.createdAt)
        }))
      ];
      for (const stmt of statements)
        await stmt;
      await saveSettings(ctx, snap.settings);
      ctx.invalidateQueries();
      return { yards: snap.yards.length, cartons: snap.cartons.length };
    }
  }),
  adminDeleteYard: defineAction({
    description: "للإدارة: يحذف حوشاً وكل كراتينه ورابطه نهائياً ويرجع اسمه وعدد كراتينه المحذوفة.",
    request: object({ id: number2().int().positive() }),
    response: object({ ok: literal(true), name: string2(), cartonCount: number2() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db();
      const yardRows = await db.select().from(yards).where(eq(yards.id, args.id)).limit(1);
      const yard = yardRows[0];
      if (!yard)
        throw new Error("هالحوش ما عاد موجود — يمكن انحذف قبل، حدّث القائمة.");
      const cartonRows = await db.select({ id: cartons.id }).from(cartons).where(eq(cartons.yardId, yard.id));
      await deleteYardBlobs(ctx, yard.id);
      await db.delete(cartons).where(eq(cartons.yardId, yard.id));
      await db.delete(yards).where(eq(yards.id, yard.id));
      await db.delete(secretAttempts).where(eq(secretAttempts.publicCode, yard.publicCode));
      ctx.invalidateQueries();
      return { ok: true, name: yard.name, cartonCount: cartonRows.length };
    }
  }),
  adminDeleteCarton: defineAction({
    description: "للإدارة: يحذف كرتوناً مسيئاً بالمعرّف دون الحاجة لقراءة مباركته.",
    request: object({ id: number2().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db();
      const rows = await db.select().from(cartons).where(eq(cartons.id, args.id)).limit(1);
      const keys = [rows[0]?.voiceBlobKey, rows[0]?.drawingBlobKey, rows[0]?.handwritingBlobKey, rows[0]?.signatureVoiceBlobKey].filter((k) => Boolean(k));
      await Promise.all(keys.map((k) => ctx.blobs.delete(k).catch(() => {})));
      await db.delete(cartons).where(eq(cartons.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminExport: defineAction({
    description: "للإدارة: نسخة احتياطية كاملة بصيغة JSON (الإعدادات والأحواش والكراتين).",
    request: object({}),
    response: object({ json: string2() }),
    async handler(ctx) {
      requireOwner(ctx);
      const db = ctx.db();
      const [settings2, yardRows, cartonRows] = await Promise.all([
        loadSettings(ctx),
        db.select().from(yards).orderBy(asc(yards.id)),
        db.select().from(cartons).orderBy(asc(cartons.id))
      ]);
      const opened = isOpened(settings2);
      return {
        json: JSON.stringify({
          app: "krtwn-tmr",
          exportedAt: new Date().toISOString(),
          redacted: !opened,
          settings: opened ? settings2 : {
            ...settings2,
            tv: { ...settings2.tv, blobKey: "" },
            adhan: { blobKey: "" },
            radio: { ...settings2.radio, blobKey: "" },
            tvChannels: settings2.tvChannels.map((ch) => ({ ...ch, blobKey: "" }))
          },
          yards: yardRows.map((y) => ({
            ...y,
            secretPlain: null,
            secretHash: opened ? y.secretHash : "redacted",
            securityAnswerHash: opened ? y.securityAnswerHash : null,
            inviteVoiceBlobKey: opened ? y.inviteVoiceBlobKey : null,
            createdAt: y.createdAt.toISOString()
          })),
          cartons: cartonRows.map((c) => {
            const released = cartonOpened(settings2, c.season);
            const yard = yardRows.find((y) => y.id === c.yardId);
            const nameVisible = !c.hideName && (released || (settings2.features.senderNamesToggle && yard ? parseDecor(yard.decor).showSenderNames : false));
            return {
              ...c,
              senderName: nameVisible ? c.senderName : "اسم مخفي",
              message: released ? c.message : "",
              voiceBlobKey: released ? c.voiceBlobKey : null,
              drawingBlobKey: released ? c.drawingBlobKey : null,
              handwritingBlobKey: released ? c.handwritingBlobKey : null,
              signatureVoiceBlobKey: released ? c.signatureVoiceBlobKey : null,
              messageColor: released ? c.messageColor : "",
              visitorToken: "redacted",
              createdAt: c.createdAt.toISOString()
            };
          })
        }, null, 2)
      };
    }
  }),
  adminImport: defineAction({
    description: "للإدارة: يستعيد نسخة احتياطية JSON ويستبدل البيانات الحالية بها.",
    request: object({ json: string2().min(10).max(5000000) }),
    response: object({ yards: number2(), cartons: number2() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      let data;
      try {
        data = JSON.parse(args.json);
      } catch {
        throw new Error("الملف مو JSON صحيح.");
      }
      const backupSchema = object({
        app: literal("krtwn-tmr"),
        redacted: boolean2().optional(),
        settings: siteSettingsSchema,
        yards: array(object({
          id: number2().int(),
          publicCode: string2(),
          secretHash: string2(),
          secretPlain: string2().max(20).nullable().optional(),
          name: string2(),
          character: string2(),
          decor: string2().optional(),
          slug: string2().nullable().optional(),
          badge: number2().int().optional(),
          premiumDecor: number2().int().optional(),
          inviteVoiceBlobKey: string2().nullable().optional(),
          inviteVoiceMime: string2().nullable().optional(),
          securityQuestion: string2().nullable().optional(),
          securityAnswerHash: string2().nullable().optional(),
          createdAt: string2()
        })),
        cartons: array(object({
          id: number2().int(),
          yardId: number2().int(),
          typeId: string2(),
          senderName: string2(),
          hideName: number2().int(),
          message: string2(),
          visitorToken: string2(),
          golden: number2().int().optional(),
          voiceBlobKey: string2().nullable().optional(),
          voiceMime: string2().nullable().optional(),
          thanks: number2().int().optional(),
          season: string2().optional(),
          drawingBlobKey: string2().nullable().optional(),
          wrapColor: string2().optional(),
          ribbonColor: string2().optional(),
          handwritingBlobKey: string2().nullable().optional(),
          favorite: number2().int().optional(),
          messageColor: string2().optional(),
          signatureVoiceBlobKey: string2().nullable().optional(),
          signatureVoiceMime: string2().nullable().optional(),
          createdAt: string2()
        }))
      });
      const parsed = backupSchema.safeParse(data);
      if (!parsed.success)
        throw new Error("هذه مو نسخة احتياطية صالحة من حوش البيت.");
      if (parsed.data.redacted) {
        throw new Error("هذه نسخة منقّحة من قبل الفتح (بدون مباركات) ولا يمكن استعادتها فوق البيانات.");
      }
      const b = parsed.data;
      const db = ctx.db();
      const statements = [
        db.delete(cartons),
        db.delete(yards),
        db.insert(settings).values({ key: "site", value: JSON.stringify(b.settings) }).onConflictDoUpdate({
          target: settings.key,
          set: { value: JSON.stringify(b.settings) }
        }),
        ...b.yards.map((y) => db.insert(yards).values({
          id: y.id,
          publicCode: y.publicCode,
          secretHash: y.secretHash,
          secretPlain: y.secretPlain ?? null,
          name: y.name,
          character: y.character,
          decor: y.decor ?? "{}",
          slug: y.slug ?? null,
          badge: y.badge ?? 0,
          premiumDecor: y.premiumDecor ?? 0,
          inviteVoiceBlobKey: y.inviteVoiceBlobKey ?? null,
          inviteVoiceMime: y.inviteVoiceMime ?? null,
          securityQuestion: y.securityQuestion ?? null,
          securityAnswerHash: y.securityAnswerHash ?? null,
          createdAt: new Date(y.createdAt)
        })),
        ...b.cartons.map((c) => db.insert(cartons).values({
          id: c.id,
          yardId: c.yardId,
          typeId: c.typeId,
          senderName: c.senderName,
          hideName: c.hideName,
          message: c.message,
          visitorToken: c.visitorToken,
          golden: c.golden ?? 0,
          voiceBlobKey: c.voiceBlobKey ?? null,
          voiceMime: c.voiceMime ?? null,
          thanks: c.thanks ?? 0,
          season: c.season ?? "ramadan",
          drawingBlobKey: c.drawingBlobKey ?? null,
          wrapColor: c.wrapColor ?? "",
          ribbonColor: c.ribbonColor ?? "",
          handwritingBlobKey: c.handwritingBlobKey ?? null,
          favorite: c.favorite ?? 0,
          messageColor: c.messageColor ?? "",
          signatureVoiceBlobKey: c.signatureVoiceBlobKey ?? null,
          signatureVoiceMime: c.signatureVoiceMime ?? null,
          createdAt: new Date(c.createdAt)
        }))
      ];
      for (const stmt of statements)
        await stmt;
      ctx.invalidateQueries();
      return { yards: b.yards.length, cartons: b.cartons.length };
    }
  })
};

// server/hosted.ts
var PORT = Number(process.env.PORT || 3000);
var ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
var SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
var SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY || "";
var VAPID_PUBLIC = process.env.VAPID_PUBLIC_KEY || "";
var VAPID_PRIVATE = process.env.VAPID_PRIVATE_KEY || "";
var VAPID_SUBJECT = process.env.VAPID_SUBJECT || "mailto:admin@example.com";
var PUBLIC_DIR = join(process.cwd(), "public");
var LOCAL_FILE = join(process.cwd(), "hawsh-data.json");
var VERSION = "إصدار ١٦";
var sqlite = new DatabaseSync(":memory:");
sqlite.exec(`
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS yards (
  id INTEGER PRIMARY KEY AUTOINCREMENT, public_code TEXT NOT NULL UNIQUE,
  secret_hash TEXT NOT NULL, secret_plain TEXT, name TEXT NOT NULL, character TEXT NOT NULL,
  decor TEXT NOT NULL DEFAULT '{}', slug TEXT, badge INTEGER NOT NULL DEFAULT 0,
  premium_decor INTEGER NOT NULL DEFAULT 0, invite_voice_blob_key TEXT,
  invite_voice_mime TEXT, security_question TEXT, security_answer_hash TEXT,
  created_at INTEGER NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS yards_slug_unique ON yards (slug);
CREATE TABLE IF NOT EXISTS secret_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT, public_code TEXT NOT NULL, attempted_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS secret_attempts_code_idx ON secret_attempts (public_code, attempted_at);
CREATE TABLE IF NOT EXISTS cartons (
  id INTEGER PRIMARY KEY AUTOINCREMENT, yard_id INTEGER NOT NULL, type_id TEXT NOT NULL,
  sender_name TEXT NOT NULL, hide_name INTEGER NOT NULL DEFAULT 0, message TEXT NOT NULL,
  visitor_token TEXT NOT NULL, golden INTEGER NOT NULL DEFAULT 0, voice_blob_key TEXT,
  voice_mime TEXT, thanks INTEGER NOT NULL DEFAULT 0, season TEXT NOT NULL DEFAULT 'ramadan',
  drawing_blob_key TEXT, wrap_color TEXT NOT NULL DEFAULT '', ribbon_color TEXT NOT NULL DEFAULT '',
  handwriting_blob_key TEXT, favorite INTEGER NOT NULL DEFAULT 0,
  message_color TEXT NOT NULL DEFAULT '', signature_voice_blob_key TEXT,
  signature_voice_mime TEXT, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS cartons_yard_idx ON cartons (yard_id, id);
CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL DEFAULT '', message TEXT NOT NULL,
  visitor_token TEXT NOT NULL, is_read INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS push_subscriptions (
  endpoint TEXT PRIMARY KEY, yard_code TEXT NOT NULL DEFAULT '', sub_json TEXT NOT NULL,
  created_at INTEGER NOT NULL);
`);
var db = drizzle(async (sqlText, params, method) => {
  const stmt = sqlite.prepare(sqlText);
  const bound = params.map((p) => p === undefined ? null : p);
  if (method === "run") {
    stmt.run(...bound);
    return { rows: [] };
  }
  if (method === "get") {
    const row = stmt.get(...bound);
    return { rows: row ? Object.values(row) : [] };
  }
  const rows = stmt.all(...bound);
  return { rows: rows.map((r) => Object.values(r)) };
}, { schema: exports_schema });
var TABLES = ["settings", "yards", "secret_attempts", "cartons", "contact_messages", "push_subscriptions"];
function snapshotTables() {
  const out = {};
  for (const t of TABLES)
    out[t] = sqlite.prepare(`SELECT * FROM ${t}`).all();
  try {
    out.__sequence = sqlite.prepare("SELECT name, seq FROM sqlite_sequence").all();
  } catch {
    out.__sequence = [];
  }
  return out;
}
function restoreTables(state) {
  sqlite.exec("BEGIN");
  try {
    for (const t of TABLES) {
      sqlite.exec(`DELETE FROM ${t}`);
      const rows = Array.isArray(state[t]) ? state[t] : [];
      const allowedCols = new Set(sqlite.prepare(`PRAGMA table_info(${t})`).all().map((r) => r.name));
      for (const row of rows) {
        const cols = Object.keys(row).filter((c) => allowedCols.has(c));
        if (!cols.length)
          continue;
        const stmt = sqlite.prepare(`INSERT INTO ${t} (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`);
        stmt.run(...cols.map((c) => row[c] ?? null));
      }
    }
    const seq = Array.isArray(state.__sequence) ? state.__sequence : [];
    for (const s of seq) {
      sqlite.prepare("DELETE FROM sqlite_sequence WHERE name = ?").run(s.name);
      sqlite.prepare("INSERT INTO sqlite_sequence (name, seq) VALUES (?, ?)").run(s.name, s.seq);
    }
    sqlite.exec("COMMIT");
  } catch (e) {
    sqlite.exec("ROLLBACK");
    throw e;
  }
}
var useSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY);
var blobCache = new Map;
var lastMainHash = "";
async function supaFetch(path, init) {
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      authorization: `Bearer ${SUPABASE_KEY}`,
      "content-type": "application/json",
      ...init?.headers ?? {}
    }
  });
}
async function supaGetRow(id) {
  const res = await supaFetch(`hawsh_state?id=eq.${encodeURIComponent(id)}&select=state`);
  if (!res.ok)
    throw new Error(`Supabase read failed: ${res.status}`);
  const rows = await res.json();
  return rows[0]?.state ?? null;
}
async function supaPutRow(id, state) {
  const res = await supaFetch("hawsh_state", {
    method: "POST",
    headers: { prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ id, state, updated_at: new Date().toISOString() })
  });
  if (!res.ok)
    throw new Error(`Supabase write failed: ${res.status} ${await res.text().catch(() => "")}`);
}
async function supaDeleteRow(id) {
  await supaFetch(`hawsh_state?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
}
function localLoad() {
  try {
    if (existsSync(LOCAL_FILE))
      return JSON.parse(readFileSync(LOCAL_FILE, "utf8"));
  } catch {}
  return {};
}
function localSave() {
  const data = { main: snapshotTables(), blobs: Object.fromEntries(blobCache) };
  const tmp = `${LOCAL_FILE}.tmp`;
  writeFileSync(tmp, JSON.stringify(data));
  renameSync(tmp, LOCAL_FILE);
}
async function loadState() {
  if (useSupabase) {
    const main = await supaGetRow("main");
    if (main && typeof main === "object")
      restoreTables(main);
    console.log(main ? "تم تحميل بيانات الحوش من Supabase" : "Supabase فارغ: بداية جديدة لحوش البيت");
  } else {
    const local = localLoad();
    if (local.main && typeof local.main === "object")
      restoreTables(local.main);
    for (const [k, v] of Object.entries(local.blobs ?? {}))
      blobCache.set(k, v);
    console.log("تنبيه: SUPABASE_URL/SUPABASE_SERVICE_KEY غير مضبوطين — الحفظ في ملف محلي hawsh-data.json (يضيع على Render عند إعادة النشر)");
  }
  lastMainHash = createHash("sha256").update(JSON.stringify(snapshotTables())).digest("hex");
}
async function persistMainIfChanged() {
  const snap = snapshotTables();
  const hash = createHash("sha256").update(JSON.stringify(snap)).digest("hex");
  if (hash === lastMainHash)
    return;
  if (useSupabase)
    await supaPutRow("main", snap);
  else
    localSave();
  lastMainHash = hash;
}
var blobs = {
  async put(key, bytes, opts) {
    const entry = {
      contentType: opts?.contentType || "application/octet-stream",
      dataBase64: Buffer.from(bytes).toString("base64")
    };
    blobCache.set(key, entry);
    if (useSupabase)
      await supaPutRow(`blob:${key}`, entry);
    else
      localSave();
  },
  async getUrl(key) {
    return `/blobs/${encodeURIComponent(key)}`;
  },
  async delete(key) {
    blobCache.delete(key);
    if (useSupabase)
      await supaDeleteRow(`blob:${key}`);
    else
      localSave();
  },
  async head(key) {
    const entry = await loadBlob(key);
    if (!entry)
      return null;
    return { size: Buffer.from(entry.dataBase64, "base64").length, contentType: entry.contentType };
  }
};
async function loadBlob(key) {
  const cached = blobCache.get(key);
  if (cached)
    return cached;
  if (!useSupabase)
    return null;
  const row = await supaGetRow(`blob:${key}`).catch(() => null);
  if (row)
    blobCache.set(key, row);
  return row;
}
async function weatherTool(query) {
  const city = query.replace(/\s*السعودية\s*$/, "").trim();
  const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ar&format=json`);
  if (!geoRes.ok)
    return { content: null };
  const geo = await geoRes.json();
  const place = geo.results?.[0];
  if (!place)
    return { content: null };
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code&timezone=Asia%2FRiyadh`);
  if (!res.ok)
    return { content: null };
  const data = await res.json();
  if (!data.current)
    return { content: null };
  const code = data.current.weather_code;
  const description = code >= 95 ? "عواصف رعدية ومطر" : code >= 51 ? "مطر" : code === 45 || code === 48 ? "ضباب وغبار" : code >= 2 ? "غائم جزئياً" : "صافي ومشمس";
  return { content: { conditions: { description, temperature: Math.round(data.current.temperature_2m) } } };
}
function b64url(buf) {
  return buf.toString("base64").replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
async function sendPush(sub) {
  if (!VAPID_PUBLIC || !VAPID_PRIVATE)
    return false;
  try {
    const aud = new URL(sub.endpoint).origin;
    const header = b64url(Buffer.from(JSON.stringify({ typ: "JWT", alg: "ES256" })));
    const payload = b64url(Buffer.from(JSON.stringify({
      aud,
      exp: Math.floor(Date.now() / 1000) + 12 * 3600,
      sub: VAPID_SUBJECT
    })));
    const signingInput = `${header}.${payload}`;
    const { createPrivateKey } = await import("node:crypto");
    const key = createPrivateKey({
      key: Buffer.from(VAPID_PRIVATE.replaceAll("-", "+").replaceAll("_", "/"), "base64"),
      format: "der",
      type: "pkcs8"
    });
    const signer = createSign("SHA256");
    signer.update(signingInput);
    const der = signer.sign(key);
    let offset = 2;
    if (der[1] & 128)
      offset += der[1] & 127;
    const rLen = der[offset + 1];
    const r = der.subarray(offset + 2, offset + 2 + rLen);
    offset = offset + 2 + rLen;
    const sLen = der[offset + 1];
    const s = der.subarray(offset + 2, offset + 2 + sLen);
    const pad = (b) => {
      const t = b.length > 32 ? b.subarray(b.length - 32) : b;
      return Buffer.concat([Buffer.alloc(32 - t.length), t]);
    };
    const signature = b64url(Buffer.concat([pad(Buffer.from(r)), pad(Buffer.from(s))]));
    const jwt = `${signingInput}.${signature}`;
    const res = await fetch(sub.endpoint, {
      method: "POST",
      headers: {
        authorization: `vapid t=${jwt}, k=${VAPID_PUBLIC}`,
        ttl: "86400",
        urgency: "normal",
        "content-length": "0"
      }
    });
    return res.ok || res.status === 201;
  } catch {
    return false;
  }
}
async function pushToYard(yardCode) {
  if (!VAPID_PUBLIC || !VAPID_PRIVATE)
    return;
  const rows = sqlite.prepare("SELECT endpoint, sub_json FROM push_subscriptions WHERE yard_code = ?").all(yardCode);
  for (const row of rows) {
    const ok = await sendPush({ endpoint: row.endpoint });
    if (!ok) {}
  }
}
function isAdmin(req) {
  if (!ADMIN_PASSWORD)
    return false;
  const given = String(req.headers["x-admin-password"] ?? "");
  if (!given)
    return false;
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(ADMIN_PASSWORD).digest();
  return timingSafeEqual(a, b);
}
function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  });
  res.end(text);
}
async function readBody(req, limit = 35651584) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limit)
      throw new Error("الطلب أكبر من المسموح");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
var MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/mp4",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".txt": "text/plain; charset=utf-8"
};
function serveFile(req, res, filePath) {
  const stat = statSync(filePath);
  const type = MIME[extname(filePath).toLowerCase()] || "application/octet-stream";
  const range = req.headers.range;
  // الكاش الطويل لملفات assets ذات الهاش فقط؛ sw.js وindex.html بلا كاش
  // حتى تصل التحديثات للجوالات فوراً (كان sw.js يُحبس سنة كاملة!)
  const isAsset = filePath.includes(`${join("public", "assets")}`);
  const cache = isAsset ? "public, max-age=31536000, immutable" : "no-cache";
  if (range) {
    const m = range.match(/bytes=(\d*)-(\d*)/);
    if (m) {
      const start = m[1] ? Number(m[1]) : 0;
      const end = m[2] ? Math.min(Number(m[2]), stat.size - 1) : stat.size - 1;
      res.writeHead(206, {
        "content-type": type,
        "content-range": `bytes ${start}-${end}/${stat.size}`,
        "accept-ranges": "bytes",
        "content-length": end - start + 1,
        "cache-control": cache
      });
      createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }
  res.writeHead(200, {
    "content-type": type,
    "content-length": stat.size,
    "accept-ranges": "bytes",
    "cache-control": cache,
    "x-content-type-options": "nosniff"
  });
  createReadStream(filePath).pipe(res);
}
async function handleAction(req, res) {
  const raw = await readBody(req);
  let parsed;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    sendJson(res, 400, { ok: false, error: "طلب غير صالح" });
    return;
  }
  const def = Actions[parsed.action ?? ""];
  if (!def) {
    sendJson(res, 404, { ok: false, error: "إجراء غير معروف" });
    return;
  }
  let args;
  try {
    args = def.request.parse(parsed.args ?? {});
  } catch {
    sendJson(res, 400, { ok: false, error: "تأكد من البيانات المدخلة وحاول مرة ثانية." });
    return;
  }
  const ctx = {
    db: () => db,
    blobs,
    viewer: { isOwner: isAdmin(req) },
    tool: { weather: weatherTool },
    invalidateQueries: () => {}
  };
  try {
    const data = await def.handler(ctx, args);
    await persistMainIfChanged();
    sendJson(res, 200, { ok: true, data });
    if (parsed.action === "addCarton") {
      const code = String(args.code ?? "").toUpperCase();
      const yard = sqlite.prepare("SELECT public_code FROM yards WHERE public_code = ? OR slug = ?").get(code, code.toLowerCase());
      if (yard)
        pushToYard(yard.public_code);
    }
  } catch (e) {
    await persistMainIfChanged().catch(() => {});
    const rawMessage = e instanceof Error ? e.message : "";
    const hasArabic = /[\u0600-\u06FF]/.test(rawMessage);
    const technical = /is not a function|is not defined|undefined|null|TypeError|ReferenceError|SyntaxError|failed to fetch|network|JSON|SQL|batch|constraint|ECONN|timeout|status code/i.test(rawMessage);
    if (!hasArabic || technical)
      console.error("action error:", parsed.action, e);
    const message = hasArabic && !technical ? rawMessage : "صار خطأ، حاول مرة ثانية.";
    sendJson(res, 400, { ok: false, error: message });
  }
}
var server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://localhost");
    const path = decodeURIComponent(url.pathname);
    if (path === "/healthz") {
      sendJson(res, 200, { ok: true, version: VERSION, supabase: useSupabase, push: Boolean(VAPID_PUBLIC && VAPID_PRIVATE) });
      return;
    }
    if (path === "/actions" && req.method === "POST") {
      await handleAction(req, res);
      return;
    }
    if (path === "/push/public-key") {
      sendJson(res, 200, { publicKey: VAPID_PUBLIC || null });
      return;
    }
    if (path === "/push/subscribe" && req.method === "POST") {
      const body = JSON.parse((await readBody(req, 65536)).toString("utf8"));
      const endpoint = body.subscription?.endpoint ?? "";
      if (!endpoint.startsWith("https://")) {
        sendJson(res, 400, { ok: false, error: "اشتراك غير صالح" });
        return;
      }
      sqlite.prepare("INSERT INTO push_subscriptions (endpoint, yard_code, sub_json, created_at) VALUES (?, ?, ?, ?) ON CONFLICT(endpoint) DO UPDATE SET yard_code = excluded.yard_code, sub_json = excluded.sub_json").run(endpoint, String(body.yardCode ?? "").toUpperCase().slice(0, 24), JSON.stringify(body.subscription), Date.now());
      await persistMainIfChanged();
      sendJson(res, 200, { ok: true });
      return;
    }
    if (path === "/push/unsubscribe" && req.method === "POST") {
      const body = JSON.parse((await readBody(req, 65536)).toString("utf8"));
      sqlite.prepare("DELETE FROM push_subscriptions WHERE endpoint = ?").run(String(body.endpoint ?? ""));
      await persistMainIfChanged();
      sendJson(res, 200, { ok: true });
      return;
    }
    if (path.startsWith("/blobs/")) {
      const key = path.slice("/blobs/".length);
      const entry = await loadBlob(key);
      if (!entry) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end("غير موجود");
        return;
      }
      const bytes = Buffer.from(entry.dataBase64, "base64");
      const range = req.headers.range?.match(/bytes=(\d*)-(\d*)/);
      if (range) {
        const start = range[1] ? Number(range[1]) : 0;
        const end = range[2] ? Math.min(Number(range[2]), bytes.length - 1) : bytes.length - 1;
        res.writeHead(206, {
          "content-type": entry.contentType,
          "content-range": `bytes ${start}-${end}/${bytes.length}`,
          "accept-ranges": "bytes",
          "content-length": end - start + 1,
          "cache-control": "private, max-age=3600"
        });
        res.end(bytes.subarray(start, end + 1));
        return;
      }
      res.writeHead(200, {
        "content-type": entry.contentType,
        "content-length": bytes.length,
        "accept-ranges": "bytes",
        "cache-control": "private, max-age=3600",
        "x-content-type-options": "nosniff"
      });
      res.end(bytes);
      return;
    }
    const safe = normalize(path).replace(/^(\.\.[/\\])+/, "");
    const filePath = join(PUBLIC_DIR, safe);
    if (safe !== "/" && filePath.startsWith(PUBLIC_DIR) && existsSync(filePath) && statSync(filePath).isFile()) {
      serveFile(req, res, filePath);
      return;
    }
    if (path.startsWith("/videos/") || path.startsWith("/assets/")) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("غير موجود");
      return;
    }
    serveFile(req, res, join(PUBLIC_DIR, "index.html"));
  } catch (e) {
    console.error(e);
    if (!res.headersSent)
      sendJson(res, 500, { ok: false, error: "صار خطأ في الخادم، حاول مرة ثانية." });
  }
});
await loadState();
if (!ADMIN_PASSWORD)
  console.log("تنبيه: ADMIN_PASSWORD غير مضبوط — الإدارة مقفلة حتى تضبطه في متغيرات Render");
server.listen(PORT, () => {
  console.log(`حوش البيت (${VERSION}) يعمل على المنفذ ${PORT} — الحفظ: ${useSupabase ? "Supabase" : "ملف محلي"}`);
});
