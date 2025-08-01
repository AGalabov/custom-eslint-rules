import { RuleTester } from '@typescript-eslint/rule-tester';
import { noConsoleLog } from './no-console-log.js';

const ruleTester = new RuleTester();

ruleTester.run('no-console-log', noConsoleLog, {
  valid: [
    "console.info('Test hello world');",
    "console.warn('Test hello world');",
    "console.error('Test hello world');",
  ],
  invalid: [
    {
      code: "console.log('Test hello world');",
      errors: [
        {
          messageId: 'noConsoleLog',
          suggestions: [
            {
              messageId: 'preferInfo',
              output: "console.info('Test hello world');",
            },
            {
              messageId: 'preferWarn',
              output: "console.warn('Test hello world');",
            },
            {
              messageId: 'preferError',
              output: "console.error('Test hello world');",
            },
          ],
        },
      ],
      output: "console.info('Test hello world');",
    },
  ],
});
