import { z } from 'zod';

const StringZodSchema = z.string(); // it is a javascript type. // it is a runtime variable

type StringZodType = z.infer<typeof StringZodSchema>; // this is a typescript type. // this is a compile time variable



/*

| File        | Reason                     |
| ----------- | -------------------------- |
| `.js`       | compiled JavaScript        |
| `.js.map`   | source map for debugging   |
| `.d.ts`     | type declaration file      |
| `.d.ts.map` | source map for declaration |

So one file becomes 4 files.

Open your tsconfig.json and modify the compilerOptions like this:

{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "target": "ES2020",
    "module": "CommonJS",
    // Other Outputs => so here .js.map, .d.ts, .d.ts.map files are not creating.

    "declaration": false,
    "declarationMap": false,
    "sourceMap": false
  }
}


*/