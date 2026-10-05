import {types} from '@putout/babel';

const {isIdentifier} = types;

const QUOTE = '> ';

export const isBlockquote = (path) => {
    const {callee} = path.node;
    
    return isIdentifier(callee, {
        name: 'blockquote',
    });
};

export const getQuote = (path) => {
    let quote = '';
    let current = path.parentPath;
    
    while (current) {
        if (isBlockquote(current))
            quote = QUOTE + quote;
        
        current = current.parentPath;
    }
    
    return quote;
};

export const endLine = (path, {write, maybe}) => {
    const quote = getQuote(path);
    
    write.newline();
    maybe.write(Boolean(quote), quote);
};
