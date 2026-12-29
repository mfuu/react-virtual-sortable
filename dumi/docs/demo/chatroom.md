```jsx
import * as React from 'react';
import VirtualList from '@/index';
import { getSentences } from '../public/sentence';
import '../global.less';

const names = ['Alice', 'Ben', 'Carol', 'Dave', 'Erin'];

function Virtual() {
  const virtualRef = React.useRef(null);
  const sequence = React.useRef(0);
  const oldestMinutesAgo = React.useRef(0);
  const loadingRef = React.useRef(false);

  const [scroller, setScroller] = React.useState(null);
  const [messages, setMessages] = React.useState([]);
  const [draft, setDraft] = React.useState('');
  const [loadingHistory, setLoadingHistory] = React.useState(false);

  const hint =
    oldestMinutesAgo.current < 300
      ? 'Scroll up to load earlier messages'
      : 'Beginning of the conversation';

  const createMessage = (text, from, minutesAgo) => {
    const time = new Date(Date.now() - minutesAgo * 60000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return {
      id: `chat-${sequence.current++}`,
      from,
      name: from === 'me' ? 'Me' : names[sequence.current % names.length],
      text,
      time,
    };
  };

  const buildHistory = (count, startMinutesAgo) => {
    const result = [];

    for (let i = 0; i < count; i++) {
      const from = (startMinutesAgo - i) % 4 === 0 ? 'me' : 'them';
      const text = getSentences(1, 3);
      result.push(createMessage(text, from, startMinutesAgo - i));
    }

    return result;
  };

  const scrollToBottomSoon = () => {
    setTimeout(() => virtualRef.current?.scrollToBottom());
  };

  React.useEffect(() => {
    oldestMinutesAgo.current = 80;
    setMessages(buildHistory(80, oldestMinutesAgo.current));
    scrollToBottomSoon();
  }, []);

  const loadHistory = () => {
    if (loadingRef.current || oldestMinutesAgo.current >= 300) return;

    loadingRef.current = true;
    setLoadingHistory(true);

    setTimeout(() => {
      const nextOldest = oldestMinutesAgo.current + 20;
      const older = buildHistory(20, nextOldest);

      oldestMinutesAgo.current = nextOldest;
      setMessages((old) => [...older, ...old]);
      setLoadingHistory(false);
      loadingRef.current = false;
    }, 500);
  };

  const send = (event) => {
    event.preventDefault();

    const text = draft.trim();
    if (!text) return;

    setMessages((old) => [...old, createMessage(text, 'me', 0)]);
    setDraft('');
    scrollToBottomSoon();

    setTimeout(() => {
      const reply = getSentences(1, 2);
      setMessages((old) => [...old, createMessage(reply, 'them', 0)]);
      scrollToBottomSoon();
    }, 700);
  };

  return (
    <section className="chat">
      <header className="chat-header flex a-i-c j-c-s">
        <div>
          <h3>Virtual chat room</h3>
          <p>{messages.length} messages rendered by a virtual list</p>
        </div>
        <span className={`status${loadingHistory ? ' busy' : ''}`}>
          {loadingHistory ? 'Loading…' : 'Online'}
        </span>
      </header>

      <div className="chat-list" ref={setScroller}>
        {scroller && (
          <VirtualList
            ref={virtualRef}
            dataKey="id"
            dataSource={messages}
            scroller={scroller}
            className="chat-content"
            keeps={20}
            disabled
            keepOffset
            onTop={loadHistory}
          >
            {(message) => {
              const mine = message.from === 'me';

              return (
                <div className={`chat-row${mine ? ' mine' : ''}`}>
                  <div className="avatar">{message.name.charAt(0)}</div>
                  <div className="bubble">
                    <div className="meta">
                      <span>{message.name}</span>
                      <time>{message.time}</time>
                    </div>
                    <p>{message.text}</p>
                  </div>
                </div>
              );
            }}
          </VirtualList>
        )}

        <div className="history-hint">
          {loadingHistory ? 'Loading earlier messages…' : hint}
        </div>
      </div>

      <form className="composer flex a-i-c" onSubmit={send}>
        <input
          name="draft"
          value={draft}
          placeholder="Type a message…"
          autoComplete="off"
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" disabled={!draft.trim()}>
          Send
        </button>
      </form>
    </section>
  );
}

export default Virtual;
```
