import { Fragment } from "react";

import { localeNameList } from "@/i18n/locale-names";

/** "Svenska · English · العربية", each name tagged with its language. */
export function LanguageNames() {
  return localeNameList.map(({ code, name }, index) => (
    <Fragment key={code}>
      {index > 0 ? <span aria-hidden="true"> · </span> : null}
      <span lang={code}>{name}</span>
    </Fragment>
  ));
}
