import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/printer/type-checker';
import {dedent} from '#dedent';
import {getQuote} from '../quote.js';

const {isTemplateLiteral} = types;

const prefixLine = (quote) => (line) => `${quote}${line}`;

const quoteLines = (quote, value) => {
    if (!quote)
        return value;
    
    return value
        .split('\n')
        .map(prefixLine(quote))
        .join('\n');
};

const isParagraph = createTypeChecker([
    ['-: -> !CallExpression'],
    ['+: node.callee.name', '=', 'paragraph'],
]);

export const codeblock = (path, {write, maybe}) => {
    const [lang, code] = path.get('arguments');
    
    const value = parseValue(code);
    const quote = getQuote(path);
    
    write(
        '```' +
        lang.node.value +
        '\n' +
        quoteLines(quote, value) +
        '\n' +
        quote +
        '```',
    );
    
    const next = path.getNextSibling();
    maybe.print.newline(isParagraph(next));
};

function parseValue(codePath) {
    if (isTemplateLiteral(codePath)) {
        const {quasis} = codePath.node;
        const [first] = quasis;
        
        return dedent(first.value.cooked);
    }
    
    return codePath.node.value;
}
