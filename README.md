# Lint правила и AST

## План за семинара

1. Започваме с готов проект, който ползва eslint конфигурация с ts файл?
   1. Обяснявам, че използвам конфигурация директно с TS файл използвайки jiti:
      1. https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-filesI
   2. Имаме `lint` + `lint:fix` команди
2. Обяснявам, че реално правилата се пишат по един и същи начин. В зависимост от типа eslint файл (mjs и тн) може да се налага различен сетъп за интегрирането им.
   1. Стандартното в момента е mjs по подразбиране и тогава може да се направи един ts файл и при промяната му да се билдва до JS (отделен подпакет) и да използват него
3. Слагаме `no-console` за да видим грешката
4. Говорене за AST, показване на AST explorer и тн
   1. An **abstract syntax tree** (**AST**) is a data structure used in [computer science](https://en.wikipedia.org/wiki/Computer_science) to represent the structure of a program or code snippet. It is a [tree](<https://en.wikipedia.org/wiki/Tree_(data_structure)>) representation of the [abstract syntactic](https://en.wikipedia.org/wiki/Abstract_syntax) structure of text (often [source code](https://en.wikipedia.org/wiki/Source_code)) written in a [formal language](https://en.wikipedia.org/wiki/Formal_language). Each node of the tree denotes a construct occurring in the text. It is sometimes called just a **syntax tree**.
   2. https://astexplorer.net/
5. Пренаписване на “правило посредством селектори” чрез no-restricted-syntax: https://eslint.org/docs/latest/rules/no-restricted-syntax
   1. Първо с `Identifier[name="console"]`, но тогава проблем с други “console” идентификатори
   2. `MemberExpression[object.name="console"][property.name="log"]`
6. Писане на custom правило

   1. https://typescript-eslint.io/developers/custom-rules/#rulecreator
   2. Директно в ts файла inline (това може и в mjs default-а да се пише директно там без TS)
   3. Правило чрез JS/TS - споменавам за parent например (и че ще покажа малко по-късно примера от DOC)
   4. Бонусът тук, е че трябва да използваме `AST_NODE_TYPES.Identifier` проверки. Ако ползваме JS файл това не е нужно - кой както предпочита
   5.

   ```
      plugins: {
         'custom-rules': {
           rules: {
             'no-console-log': noConsoleLog,
           },
      },
      rules: {
         'custom-rules/no-console-log': 'error',
       },
   ```

7. Преместване в различен файл и импортване
8. Писане на тестове

   1. https://typescript-eslint.io/packages/rule-tester/ + https://typescript-eslint.io/packages/rule-tester/#vitest
   2. `npm i -save-dev @typescript-eslint/rule-tester`
   3. `npm i -save-dev vitest vite`
   4. `vitest.config.ts`:

      ```jsx
      import { defineConfig } from 'vite';

      export default defineConfig({
        test: {
          setupFiles: ['./eslint-rules/test-setup.ts'],
        },
      });
      // горният файл е със съдържание според документацията
      ```

   5. Да добавя `vitest.config.ts` в tsconfig-a (include)
   6. Да добавя test скрипт (`”test”: “vitest”`)

   ```jsx
   ruleTester.run('no-console-log', noConsoleLog, {
     valid: [
       'const test = "console"',
       'const console = 123',
       'console.error(a)',
       'console.warn(a)',
     ],
     invalid: [
       { code: 'console.log(a)', errors: [{ messageId: 'noConsoleLog' }] },
     ],
   });
   ```

9. Конфигуриране на fixer
   1. https://eslint.org/docs/latest/extend/custom-rules#applying-fixes
   2. `fixable: 'code'`
   3. `fix: (fixer) => fixer.replaceText(node.property, 'warn'),`
10. Тестове за fixer-а
    1. `output: 'console.warn(a)',`
11. Suggestions

    ```jsx
    suggest: [
      {
         fix: (fixer) => fixer.replaceText(node.property, 'info'),
         messageId: 'preferInfo',
      }
      ...
    ]
    ```

12. Тестове за suggestions:

    ```jsx
    errors: [
            {
              messageId: 'noConsoleLog',
              suggestions: [
                {
                  messageId: 'preferInfo',
                  output: 'console.info(a)',
                },
                ...
              ],
            },
          ],
    ```

13. Примери на по-сложни, но истински употреби:
    1. Примери от AAP Capi за селектори (малко ми е бавно, но мога да пускам `npm run eslint` в `packages/capi`)
       1. Да ги покажа в eslintrc
       2. `url: constructUrl('{surveyId}/surveypage', { surveyId: id }),` мога да го променя да е интерполиран
       3. `console.error(error)` - би хванало и logger.error и тн
    2. Примера от DOC за parent рекурсията
       1. Превръщане в TS код - `eslint-rule-using-typescript` branch
       2. Тестване на `LoginPage` - и за `requiredString` и за `z.`
       3. Обяснение как:
          1. тук ни трябва някаква форма на рекурсия, защото не знаем колко назад може да бъде z извикването
          2. Също така има неща като z.enum и z.literal, които са доста по-пипкави и там може да се ползва литерал. Малко сме го изхакали с това да е втори аргумент, но работи засега
          3. Удобно как преизползваме логиката
       4. Пример как сме го направили да се билдва
