import {types} from '@putout/babel';
import {
    isPrev,
    isNext,
} from '@putout/printer/is';
import {dedent} from '#dedent';
import {endsLine} from '#printer/is';
import {isBlockquote} from '../quote.js';

const {
    isIdentifier,
    isTemplateLiteral,
} = types;

const isList = (path) => {
    const {callee} = path.node;
    
    return isIdentifier(callee, {
        name: 'ul',
    }) || isIdentifier(callee, {
        name: 'ol',
    });
};

const isNested = (args, i) => isBlockquote(args[i + 1]);

export const blockquote = (path, {maybe, write, traverse}) => {
    const args = path.get('arguments');
    const n = args.length - 1;
    
    maybe.write.newline(isPrev(path) && !endsLine(path.getPrevSibling()));
    
    for (const [i, arg] of args.entries()) {
        const {callee} = arg.node;
        
        write('> ');
        
        const isParagraph = callee && callee.name === 'paragraph';
        
        if (!isParagraph) {
            traverse(arg);
        } else {
            const paragraphArgs = arg.get('arguments');
            
            for (const [j, paragraphArg] of paragraphArgs.entries()) {
                if (isOnlyNewline(paragraphArg))
                    continue;
                
                traverse(paragraphArg);
                
                if (isOnlyNewline(paragraphArgs[j + 1])) {
                    write.newline();
                    write('> ');
                }
            }
        }
        
        const list = isList(arg);
        
        if (!list)
            maybe.write.newline(i < n);
        
        if (i < n) {
            maybe.write.newline(list);
            
            if (!isNested(args, i)) {
                write('>');
                write.newline();
            }
        }
    }
    
    maybe.write.newline(isNext(path));
};

function isOnlyNewline(path) {
    if (!path || !isTemplateLiteral(path))
        return false;
    
    const [quasi] = path.node.quasis;
    const cooked = dedent(quasi.value.cooked);
    
    return cooked === '\n';
}
