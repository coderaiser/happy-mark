import {types} from '@putout/babel';
import {convertBlock} from '#parser/block';

const {identifier, callExpression} = types;

export const blockquote = (node) => {
    return callExpression(identifier('blockquote'), node.children.map(convertBlock));
};
