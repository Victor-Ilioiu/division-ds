import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'CommentThread',
  title: 'Comment thread',
  aliases: ['Comments'],
  tier: 'organisms',
  slug: 'comment-thread',
  summary:
    "The comments on one item, as in an issue tracker: each with an avatar, the author, a time, the text and its actions (Reply, Edit, Delete), replies one level deep under the comment they answer, and a box to add a comment at the end. An assistant's comments carry an AiLabel, so a thread shared by people and an agent always says who wrote what.",
  whenToUse: [
    {
      level: 'should',
      statement: 'People, and an assistant working on the item, discussing one item, such as a ticket, a document or an order.',
    },
    {
      level: 'should-not',
      statement: 'A conversation with an assistant, turn by turn.',
      alternatives: [
        { to: 'ChatThread', note: 'the conversation is with the assistant alone, turn by turn.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A record of what happened to the item.',
      alternatives: [
        { to: 'Timeline', note: 'the entries record what happened rather than what people said.' },
      ],
    },
  ],
  requires: ['A Toaster at the root, as every overlay needs: Delete asks in an AlertDialog.'],
  anatomy: [
    { part: 'List', description: 'An ol named by label, oldest comment first.' },
    { part: 'Comment', description: 'An article named by its author: a small Avatar, the name, an AiLabel for an assistant, the time in a time element, and "Edited" after a change.' },
    { part: 'Body', description: 'The text, line breaks kept, or what renderBody draws.' },
    { part: 'Actions', description: 'Reply, Edit and Delete as quiet link buttons, each named with the author ("Reply to Ilse Varga"). Edit and Delete show only on comments that allow them.' },
    { part: 'Replies', description: 'An ol under the comment, behind a hairline rail. A reply to a reply joins the same list.' },
    { part: 'Comment box', description: 'A Textarea in a FormField with a Comment button. Ctrl+Enter sends it. Reply and Edit open the same box in place.' },
    { part: 'Empty state', description: 'A small EmptyState when there are no comments yet.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. Names the list: "Comments on #12".' },
    { name: 'comments', type: 'readonly ThreadComment[]', description: 'Required. { id, author, body, time, timeLabel, edited?, canEdit?, canDelete?, replies? }, oldest first. author is { name, avatarSrc?, assistant? }.' },
    { name: 'onAdd', type: '(body: string, parentId: string | null) => void | Promise<unknown>', description: 'Turns on the comment box and Reply. parentId is null for a new comment, or the top-level comment a reply belongs to. Return a promise to keep the button busy until it settles; when it rejects, the text stays in the box.' },
    { name: 'onEdit', type: '(id: string, body: string) => void | Promise<unknown>', description: 'Turns on Edit for comments with canEdit.' },
    { name: 'onDelete', type: '(id: string) => void | Promise<unknown>', description: 'Turns on Delete for comments with canDelete. An AlertDialog asks first.' },
    { name: 'renderBody', type: '(comment: ThreadComment) => ReactNode', default: 'the text, line breaks kept', description: 'How the text is drawn, for links or Markdown.' },
    { name: 'composerLabel', type: 'string', default: "'Add a comment'", description: "The comment box's label." },
    { name: 'composerHelp', type: 'string', description: 'Help under the label: who reads the comments, what happens next.' },
    { name: 'submitLabel', type: 'string', default: "'Comment'", description: "The comment box's button." },
    { name: 'emptyTitle', type: 'string', default: "'No comments yet'", description: 'The empty state title.' },
    { name: 'emptyLevel', type: '2 | 3 | 4', default: '3', description: "The empty state's heading level." },
    { name: 'className', type: 'string', description: 'Merged with the root classes. When Tailwind utility classes clash, the later one wins.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'The root div.' },
  ],
  traits: [
    {
      id: 'emptyLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the empty state\'s title renders, when there are no comments yet. The look stays the same at every level; pick the one that fits the page outline.',
      values: ['3', '2', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves through each comment in order: its Reply, Edit and Delete buttons (each only where turned on), then its replies the same way, then the new-comment box and its submit button. An open reply box sits under its comment, and an open edit box takes the comment's place. A submit button is skipped while its box is empty." },
    { key: 'Enter', does: "On Reply or Edit, opens a box for it and puts focus in its text field; Edit fills it with the comment's text. On Delete, opens a dialog that asks first, with focus on Keep comment; on Delete comment there, focus returns to the comment's Delete button, or to the page toasts or the main region once that button is gone. On a submit button, sends the text. On Cancel, closes the box. When a reply or edit box closes, by Cancel or by sending, focus is not moved on purpose and drops to the page. In a text field, Enter starts a new line and never sends." },
    { key: 'Space', does: 'On any of these buttons, does what Enter does on it, when the key is released. In a text field it types a space.' },
    { key: 'Ctrl+Enter', does: 'In any comment box, sends it, the same as its submit button; nothing is sent while the box is empty or a send is still pending. Cmd+Enter on a Mac. Once the send succeeds, the new-comment box empties and keeps focus, while a reply or edit box closes and focus drops to the page.' },
    { key: 'Escape', does: "In the delete dialog, closes it without deleting and returns focus to the comment's Delete button. In a comment box, Escape does nothing." },
  ],
  rules: [
    {
      id: 'mark-assistant-comments',
      level: 'must',
      statement: 'Mark every comment an assistant wrote with `author.assistant`, so its `AiLabel` says so.',
    },
    {
      id: 'own-comments-only',
      level: 'must',
      statement:
        'Let people edit and delete only their own comments, by setting `canEdit` and `canDelete` per comment.',
    },
    {
      id: 'say-who-reads',
      level: 'should',
      statement: 'Say in `composerHelp` who reads the comments, when an agent picks them up.',
    },
    {
      id: 'no-assistant-chat',
      level: 'should-not',
      statement: 'Use it as a chat with an assistant, because that is `ChatThread`.',
    },
    {
      id: 'no-deep-replies',
      level: 'should-not',
      statement:
        'Nest replies deeper than one level, because the component joins a reply to a reply to the same parent for you.',
    },
  ],
}
