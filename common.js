import { expect } from "@playwright/test";
import { match } from "assert";

 /*  string format

    @parm str string ,needs to be formatted
    @parm args arguments, needs to be placed properly in the string

 */
     export const strinFormat=(str,...args)=>

      str.replace(/{(\d+)}/g, (match, index) => args[index]?.toString() || "");

