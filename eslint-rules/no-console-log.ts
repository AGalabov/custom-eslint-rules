import { AST_NODE_TYPES, ESLintUtils } from '@typescript-eslint/utils';

const createRule = ESLintUtils.RuleCreator(
  (name) => `https://example.com/rule/${name}`
);

export const noConsoleLog = createRule({
  create(context) {
    return {
      MemberExpression(node) {
        if (
          node.object.type === AST_NODE_TYPES.Identifier &&
          node.object.name === 'console' &&
          node.property.type === AST_NODE_TYPES.Identifier &&
          node.property.name === 'log'
        ) {
          context.report({
            messageId: 'noConsoleLog',
            node,
            fix: (fixer) => fixer.replaceText(node.property, 'info'),
            suggest: [
              {
                messageId: 'preferInfo',
                fix: (fixer) => fixer.replaceText(node.property, 'info'),
              },
              {
                messageId: 'preferWarn',
                fix: (fixer) => fixer.replaceText(node.property, 'warn'),
              },
              {
                messageId: 'preferError',
                fix: (fixer) => fixer.replaceText(node.property, 'error'),
              },
            ],
          });
        }
      },
    };
  },
  name: 'no-console-log',
  meta: {
    docs: {
      description:
        'Console log should not be used as it is not descriptive enough. Please use one of info/warn/error.',
    },
    messages: {
      noConsoleLog: 'Console log is not allowed please use info/warn/error.',
      preferInfo: 'Use console.info instead',
      preferWarn: 'Use console.warn instead',
      preferError: 'Use console.error instead',
    },
    type: 'suggestion',
    schema: [],
    fixable: 'code',
    hasSuggestions: true,
  },
  defaultOptions: [],
});
