import { memo } from 'react';
import type { MoveListItem } from '../../shared/MoveListItem/MoveListItem';
import { itemKey } from '../../shared/itemKey/itemKey';
import { InlineTokenText } from './elements/InlineTokenText/InlineTokenText';
import { MoveRow } from './elements/MoveRow/MoveRow';
import { isSameEntry } from './elements/isSameEntry/isSameEntry';
import { CommentButton } from './shared/CommentButton/CommentButton';
import './MoveListEntry.css';

export type MoveListEntryProps = { item: MoveListItem };

export const MoveListEntry = memo(function Entry({ item }: MoveListEntryProps) {
  if (item.kind === 'row') return <MoveRow row={item} />;
  if (item.kind === 'comment')
    return (
      <div>
        <CommentButton move={item.move} />
      </div>
    );
  if (item.kind === 'rows')
    return (
      <div className="move-list-variation">
        {item.items.map((child) => (
          <MoveListEntry key={itemKey(child)} item={child} />
        ))}
      </div>
    );
  return (
    <div className="move-list-variation move-list-inline">
      {item.tokens.map((token, index) => (
        <InlineTokenText key={index} token={token} />
      ))}
    </div>
  );
}, isSameEntry);
