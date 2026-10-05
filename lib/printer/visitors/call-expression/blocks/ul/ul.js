import {types} from '@putout/babel';
import {getQuote} from '../quote.js';

const {isCallExpression} = types;

const getDash = () => '- ';

const getNumber = (k) => `${k}. `;

const createList = (getPrefix) => (path, {write, traverse, maybe}) => {
    const args = path.get('arguments');
    const depth = getListDepth(path);
    const indent = '    '.repeat(depth);
    const quote = getQuote(path);
    const {length} = args;
    const n = length - 1;
    let k = 1;
    
    for (const [i, item] of args.entries()) {
        maybe.write(i && quote, quote);
        write(indent + getPrefix(k++));
        traverse(item);
        
        if (!quote || i < n)
            write.newline();
    }
};

export const ul = createList(getDash);

export const ol = createList(getNumber);

function getListDepth(path) {
    let depth = 0;
    let current = path.parentPath;
    
    while (current) {
        if (isCallExpression(current) && current.node.callee) {
            const {name} = current.node.callee;
            
            if (name === 'ul' || name === 'ol')
                ++depth;
        }
        
        current = current.parentPath;
    }
    
    return depth;
}
