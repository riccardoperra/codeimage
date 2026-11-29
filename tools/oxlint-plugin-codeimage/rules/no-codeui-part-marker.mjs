export const noCodeuiPartMarker = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      marker:
        'CodeUI owns the data-cui part marker. Use an app class or data attribute on local markup.',
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (
          node.name.type === 'JSXIdentifier' &&
          node.name.name === 'data-cui'
        ) {
          context.report({node, messageId: 'marker'});
        }
      },
    };
  },
};
