"use strict";(self.webpackChunkreact_virtual_sortable=self.webpackChunkreact_virtual_sortable||[]).push([[467],{37306:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return y}});var v=e(55420),d=e.n(v),P=e(11604),E=e.n(P),T=e(65705),D=e.n(T),M=e(98312),x=e.n(M),_=e(96540),b=e(77040),p=e(86379),y={"docs-demo-basic-demo-0":{component:_.memo(_.lazy(x()(d()().mark(function m(){var n,i,r,u,c,l;return d()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return l=function(){var C=n.useState(c(1e3,0)),s=E()(C,2),L=s[0],A=s[1],R=function(f){A(function(){return f.list})};return n.createElement(r,{dataKey:"id",dataSource:L,onDrop:R,handle:".handle",chosenClass:"chosen",className:"virtual-list"},function(g,f,B){return n.createElement("div",{className:"list-item"},n.createElement("div",{className:"item-title"},n.createElement("span",{className:"index"},"#",g.index),n.createElement("span",{className:"handle"},"\u2630")),n.createElement("p",null,g.desc))})},t.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return n=t.sent,t.next=6,e.e(578).then(e.bind(e,27578));case 6:return i=t.sent,r=i.default,t.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return u=t.sent,c=u.getPageData,t.t0=D(),t.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:l});case 18:case"end":return t.stop()}},m)})))),asset:{type:"BLOCK",id:"docs-demo-basic-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
import VirtualList from '@/index';
import { getPageData } from '../public/sentence';
import '../global.less';

function Virtual() {

  const [list, setList] = React.useState(getPageData(1000, 0));

  const handleDrop = (params) => {
    setList(() => params.list);
  }

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      onDrop={handleDrop}
      handle=".handle"
      chosenClass="chosen"
      className="virtual-list"
    >
      {
        (item, index, key) => {
          return (
            <div className="list-item">
              <div className="item-title">
                <span className="index">#{ item.index }</span>
                <span className="handle">\u2630</span>
              </div>
              <p>{ item.desc }</p>
            </div>
          )
        }
      }
    </VirtualList>
  )
}

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/basic",context:{"../global.less":b,"../public/sentence.ts":p,react:o||(o=e.t(_,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":p},renderOpts:{compile:(function(){var m=x()(d()().mark(function i(){var r,u=arguments;return d()().wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return l.next=2,e.e(306).then(e.bind(e,12306));case 2:return l.abrupt("return",(r=l.sent).default.apply(r,u));case 3:case"end":return l.stop()}},i)}));function n(){return m.apply(this,arguments)}return n})()}}}}),1197:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return n}});var v=e(55420),d=e.n(v),P=e(45647),E=e.n(P),T=e(11604),D=e.n(T),M=e(65705),x=e.n(M),_=e(98312),b=e.n(_),p=e(96540),y=e(77040),m=e(86379),n={"docs-demo-chatroom-demo-0":{component:p.memo(p.lazy(b()(d()().mark(function i(){var r,u,c,l,O,t,I;return d()().wrap(function(s){for(;;)switch(s.prev=s.next){case 0:return I=function(){var A=r.useRef(null),R=r.useRef(0),g=r.useRef(0),f=r.useRef(!1),B=r.useState(null),k=D()(B,2),V=k[0],N=k[1],F=r.useState([]),G=D()(F,2),Y=G[0],z=G[1],Z=r.useState(""),H=D()(Z,2),S=H[0],w=H[1],J=r.useState(!1),ee=D()(J,2),Q=ee[0],te=ee[1],ae=g.current<300?"Scroll up to load earlier messages":"Beginning of the conversation",X=function(j,W,U){var $=new Date(Date.now()-U*6e4).toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"});return{id:"chat-".concat(R.current++),from:W,name:W==="me"?"Me":t[R.current%t.length],text:j,time:$}},ne=function(j,W){for(var U=[],$=0;$<j;$++){var oe=(W-$)%4===0?"me":"them",se=O(1,3);U.push(X(se,oe,W-$))}return U},q=function(){setTimeout(function(){var j;return(j=A.current)===null||j===void 0?void 0:j.scrollToBottom()})};r.useEffect(function(){g.current=80,z(ne(80,g.current)),q()},[]);var re=function(){f.current||g.current>=300||(f.current=!0,te(!0),setTimeout(function(){var j=g.current+20,W=ne(20,j);g.current=j,z(function(U){return[].concat(E()(W),E()(U))}),te(!1),f.current=!1},500))},le=function(j){j.preventDefault();var W=S.trim();W&&(z(function(U){return[].concat(E()(U),[X(W,"me",0)])}),w(""),q(),setTimeout(function(){var U=O(1,2);z(function($){return[].concat(E()($),[X(U,"them",0)])}),q()},700))};return r.createElement("section",{className:"chat"},r.createElement("header",{className:"chat-header flex a-i-c j-c-s"},r.createElement("div",null,r.createElement("h3",null,"Virtual chat room"),r.createElement("p",null,Y.length," messages rendered by a virtual list")),r.createElement("span",{className:"status".concat(Q?" busy":"")},Q?"Loading\u2026":"Online")),r.createElement("div",{className:"chat-list",ref:N},V&&r.createElement(c,{ref:A,dataKey:"id",dataSource:Y,scroller:V,className:"chat-content",keeps:20,disabled:!0,keepOffset:!0,onTop:re},function(K){var j=K.from==="me";return r.createElement("div",{className:"chat-row".concat(j?" mine":"")},r.createElement("div",{className:"avatar"},K.name.charAt(0)),r.createElement("div",{className:"bubble"},r.createElement("div",{className:"meta"},r.createElement("span",null,K.name),r.createElement("time",null,K.time)),r.createElement("p",null,K.text)))}),r.createElement("div",{className:"history-hint"},Q?"Loading earlier messages\u2026":ae)),r.createElement("form",{className:"composer flex a-i-c",onSubmit:le},r.createElement("input",{name:"draft",value:S,placeholder:"Type a message\u2026",autoComplete:"off",onChange:function(j){return w(j.target.value)}}),r.createElement("button",{type:"submit",disabled:!S.trim()},"Send")))},s.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return r=s.sent,s.next=6,e.e(578).then(e.bind(e,27578));case 6:return u=s.sent,c=u.default,s.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return l=s.sent,O=l.getSentences,s.t0=x(),s.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return s.t1=s.sent,(0,s.t0)(s.t1),t=["Alice","Ben","Carol","Dave","Erin"],s.abrupt("return",{default:I});case 19:case"end":return s.stop()}},i)})))),asset:{type:"BLOCK",id:"docs-demo-chatroom-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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
      id: \`chat-\${sequence.current++}\`,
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
        <span className={\`status\${loadingHistory ? ' busy' : ''}\`}>
          {loadingHistory ? 'Loading\u2026' : 'Online'}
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
                <div className={\`chat-row\${mine ? ' mine' : ''}\`}>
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
          {loadingHistory ? 'Loading earlier messages\u2026' : hint}
        </div>
      </div>

      <form className="composer flex a-i-c" onSubmit={send}>
        <input
          name="draft"
          value={draft}
          placeholder="Type a message\u2026"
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

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/chatroom",context:{"../global.less":y,"../public/sentence.ts":m,react:o||(o=e.t(p,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":y,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":m},renderOpts:{compile:(function(){var i=b()(d()().mark(function u(){var c,l=arguments;return d()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.e(306).then(e.bind(e,12306));case 2:return t.abrupt("return",(c=t.sent).default.apply(c,l));case 3:case"end":return t.stop()}},u)}));function r(){return i.apply(this,arguments)}return r})()}}}}),47223:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return y}});var v=e(55420),d=e.n(v),P=e(11604),E=e.n(P),T=e(65705),D=e.n(T),M=e(98312),x=e.n(M),_=e(96540),b=e(77040),p=e(86379),y={"docs-demo-group-demo-0":{component:_.memo(_.lazy(x()(d()().mark(function m(){var n,i,r,u,c,l;return d()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return l=function(){var C=n.useState(c(1e3,0)),s=E()(C,2),L=s[0],A=s[1],R=function(f){A(function(){return f.list})};return n.createElement(r,{dataKey:"id",dataSource:L,onDrop:R,group:"g",handle:".handle",chosenClass:"chosen",className:"virtual-list flex-1"},function(g,f,B){return n.createElement("div",{className:"list-item"},n.createElement("div",{className:"item-title"},n.createElement("span",{className:"index"},"#",g.index),n.createElement("span",{className:"handle"},"\u2630")))})},t.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return n=t.sent,t.next=6,e.e(578).then(e.bind(e,27578));case 6:return i=t.sent,r=i.default,t.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return u=t.sent,c=u.getPageData,t.t0=D(),t.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:function(){return n.createElement("div",{className:"flex"},n.createElement(l,{key:"g1"}),n.createElement(l,{key:"g2"}))}});case 18:case"end":return t.stop()}},m)})))),asset:{type:"BLOCK",id:"docs-demo-group-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
import VirtualList from '@/index';
import { getPageData } from '../public/sentence';
import '../global.less';

function Virtual() {

  const [list, setList] = React.useState(getPageData(1000, 0));

  const handleDrop = (params) => {
    setList(() => params.list);
  }

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      onDrop={handleDrop}
      group="g"
      handle=".handle"
      chosenClass="chosen"
      className="virtual-list flex-1"
    >
      {
        (item, index, key) => {
          return (
            <div className="list-item">
              <div className="item-title">
                <span className="index">#{ item.index }</span>
                <span className="handle">\u2630</span>
              </div>
            </div>
          )
        }
      }
    </VirtualList>
  )
}

export default () => {
  return (
    <div className="flex">
      <Virtual key="g1"></Virtual>
      <Virtual key="g2"></Virtual>
    </div>
  )
};`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/group",context:{"../global.less":b,"../public/sentence.ts":p,react:o||(o=e.t(_,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":p},renderOpts:{compile:(function(){var m=x()(d()().mark(function i(){var r,u=arguments;return d()().wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return l.next=2,e.e(306).then(e.bind(e,12306));case 2:return l.abrupt("return",(r=l.sent).default.apply(r,u));case 3:case"end":return l.stop()}},i)}));function n(){return m.apply(this,arguments)}return n})()}}}}),16704:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return y}});var v=e(55420),d=e.n(v),P=e(11604),E=e.n(P),T=e(65705),D=e.n(T),M=e(98312),x=e.n(M),_=e(96540),b=e(77040),p=e(86379),y={"docs-demo-horizontal-demo-0":{component:_.memo(_.lazy(x()(d()().mark(function m(){var n,i,r,u,c,l;return d()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return l=function(){var C=n.useState(c(1e3,0)),s=E()(C,2),L=s[0],A=s[1],R=function(f){A(function(){return f.list})};return n.createElement(r,{dataKey:"id",dataSource:L,onDrop:R,handle:".handle",direction:"horizontal",chosenClass:"chosen",className:"horizontal-list",wrapStyle:{display:"flex"}},function(g,f,B){return n.createElement("div",{className:"list-item"},n.createElement("div",{className:"item-title"},n.createElement("span",{className:"index"},"#",g.index),n.createElement("span",{className:"handle"},"\u2630")),n.createElement("p",null,g.desc))})},t.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return n=t.sent,t.next=6,e.e(578).then(e.bind(e,27578));case 6:return i=t.sent,r=i.default,t.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return u=t.sent,c=u.getPageData,t.t0=D(),t.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:l});case 18:case"end":return t.stop()}},m)})))),asset:{type:"BLOCK",id:"docs-demo-horizontal-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
import VirtualList from '@/index';
import { getPageData } from '../public/sentence';
import '../global.less';

function Virtual() {

  const [list, setList] = React.useState(getPageData(1000, 0));

  const handleDrop = (params) => {
    setList(() => params.list);
  }

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      onDrop={handleDrop}
      handle=".handle"
      direction="horizontal"
      chosenClass="chosen"
      className="horizontal-list"
      wrapStyle={{ display: 'flex' }}
    >
      {
        (item, index, key) => {
          return (
            <div className="list-item">
              <div className="item-title">
                <span className="index">#{ item.index }</span>
                <span className="handle">\u2630</span>
              </div>
              <p>{ item.desc }</p>
            </div>
          )
        }
      }
    </VirtualList>
  )
}

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/horizontal",context:{"../global.less":b,"../public/sentence.ts":p,react:o||(o=e.t(_,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":p},renderOpts:{compile:(function(){var m=x()(d()().mark(function i(){var r,u=arguments;return d()().wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return l.next=2,e.e(306).then(e.bind(e,12306));case 2:return l.abrupt("return",(r=l.sent).default.apply(r,u));case 3:case"end":return l.stop()}},i)}));function n(){return m.apply(this,arguments)}return n})()}}}}),47788:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return n}});var v=e(55420),d=e.n(v),P=e(45647),E=e.n(P),T=e(11604),D=e.n(T),M=e(65705),x=e.n(M),_=e(98312),b=e.n(_),p=e(96540),y=e(77040),m=e(86379),n={"docs-demo-infinity-demo-0":{component:p.memo(p.lazy(b()(d()().mark(function i(){var r,u,c,l,O,t,I;return d()().wrap(function(s){for(;;)switch(s.prev=s.next){case 0:return I=function(){var A=r.useState(O(50,0)),R=D()(A,2),g=R[0],f=R[1],B=function(){setTimeout(function(){f(function(N){return[].concat(E()(N),E()(O(10,N.length)))})},1e3)},k=function(N){f(function(){return N.list})};return r.createElement(c,{dataKey:"id",dataSource:g,onDrop:k,onBottom:B,footer:t(),handle:".handle",chosenClass:"chosen",className:"virtual-list"},function(V,N,F){return r.createElement("div",{className:"list-item"},r.createElement("div",{className:"item-title"},r.createElement("span",{className:"index"},"#",V.index),r.createElement("span",{className:"handle"},"\u2630")),r.createElement("p",null,V.desc))})},s.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return r=s.sent,s.next=6,e.e(578).then(e.bind(e,27578));case 6:return u=s.sent,c=u.default,s.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return l=s.sent,O=l.getPageData,s.t0=x(),s.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return s.t1=s.sent,(0,s.t0)(s.t1),t=function(){return r.createElement("div",{className:"flex align-center justify-center",style:{height:"40px"}},r.createElement("div",{className:"loading"}))},s.abrupt("return",{default:I});case 19:case"end":return s.stop()}},i)})))),asset:{type:"BLOCK",id:"docs-demo-infinity-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
import VirtualList from '@/index';
import { getPageData } from '../public/sentence';
import '../global.less';

const Footer = () => {
  return (
    <div className="flex align-center justify-center" style={{ height: '40px' }}>
      <div className="loading"></div>
    </div>
  )
}

function Virtual() {

  const [list, setList] = React.useState(getPageData(50, 0));

  const handleToBottom = () => {
    setTimeout(() => {
      setList((oldlist) => [...oldlist, ...getPageData(10, oldlist.length)])
    }, 1000)
  }

  const handleDrop = (params) => {
    setList(() => params.list);
  }

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      onDrop={handleDrop}
      onBottom={handleToBottom}
      footer={Footer()}
      handle=".handle"
      chosenClass="chosen"
      className="virtual-list"
    >
      {
        (item, index, key) => {
          return (
            <div className="list-item">
              <div className="item-title">
                <span className="index">#{ item.index }</span>
                <span className="handle">\u2630</span>
              </div>
              <p>{ item.desc }</p>
            </div>
          )
        }
      }
    </VirtualList>
  )
}

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/infinity",context:{"../global.less":y,"../public/sentence.ts":m,react:o||(o=e.t(p,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":y,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":m},renderOpts:{compile:(function(){var i=b()(d()().mark(function u(){var c,l=arguments;return d()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.e(306).then(e.bind(e,12306));case 2:return t.abrupt("return",(c=t.sent).default.apply(c,l));case 3:case"end":return t.stop()}},u)}));function r(){return i.apply(this,arguments)}return r})()}}}}),6998:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return y}});var v=e(55420),d=e.n(v),P=e(11604),E=e.n(P),T=e(65705),D=e.n(T),M=e(98312),x=e.n(M),_=e(96540),b=e(77040),p=e(86379),y={"docs-demo-scroller-demo-0":{component:_.memo(_.lazy(x()(d()().mark(function m(){var n,i,r,u,c,l;return d()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return l=function(){var C=n.useState(c(100,0)),s=E()(C,2),L=s[0],A=s[1],R=function(f){A(function(){return f.list})};return n.createElement(r,{dataKey:"id",dataSource:L,onDrop:R,scroller:document,handle:".handle",chosenClass:"chosen"},function(g,f,B){return n.createElement("div",{className:"list-item"},n.createElement("div",{className:"item-title"},n.createElement("span",{className:"index"},"#",g.index),n.createElement("span",{className:"handle"},"\u2630")),n.createElement("p",null,g.desc))})},t.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return n=t.sent,t.next=6,e.e(578).then(e.bind(e,27578));case 6:return i=t.sent,r=i.default,t.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return u=t.sent,c=u.getPageData,t.t0=D(),t.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:l});case 18:case"end":return t.stop()}},m)})))),asset:{type:"BLOCK",id:"docs-demo-scroller-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
import VirtualList from '@/index';
import { getPageData } from '../public/sentence';
import '../global.less';

function Virtual() {

  const [list, setList] = React.useState(getPageData(100, 0));

  const handleDrop = (params) => {
    setList(() => params.list);
  }

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      onDrop={handleDrop}
      scroller={document}
      handle=".handle"
      chosenClass="chosen"
    >
      {
        (item, index, key) => {
          return (
            <div className="list-item">
              <div className="item-title">
                <span className="index">#{ item.index }</span>
                <span className="handle">\u2630</span>
              </div>
              <p>{ item.desc }</p>
            </div>
          )
        }
      }
    </VirtualList>
  )
}

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/scroller",context:{"../global.less":b,"../public/sentence.ts":p,react:o||(o=e.t(_,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":p},renderOpts:{compile:(function(){var m=x()(d()().mark(function i(){var r,u=arguments;return d()().wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return l.next=2,e.e(306).then(e.bind(e,12306));case 2:return l.abrupt("return",(r=l.sent).default.apply(r,u));case 3:case"end":return l.stop()}},i)}));function n(){return m.apply(this,arguments)}return n})()}}}}),55168:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return y}});var v=e(55420),d=e.n(v),P=e(11604),E=e.n(P),T=e(65705),D=e.n(T),M=e(98312),x=e.n(M),_=e(96540),b=e(77040),p=e(86379),y={"docs-demo-scrollto-demo-0":{component:_.memo(_.lazy(x()(d()().mark(function m(){var n,i,r,u,c,l;return d()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return l=function(){var C=n.useRef(null),s=n.useState(c(1e3,0)),L=E()(s,2),A=L[0],R=L[1],g=n.useState(20),f=E()(g,2),B=f[0],k=f[1],V=n.useState("top"),N=E()(V,2),F=N[0],G=N[1],Y=function(w){R(function(){return w.list})},z=function(w){var J=event.target.value;B.current=J},Z=function(){C.current.scrollToIndex(B,F)},H=function(w){w.stopPropagation()};return n.createElement("div",null,n.createElement("button",{onClick:function(){return Z()}},"scroll to",n.createElement("input",{value:B,type:"number",pattern:"[0-9]*",onChange:function(w){return k(w.target.value)},onClick:H}),"align:",n.createElement("select",{value:F,onChange:function(w){return G(w.target.value)},onClick:H},n.createElement("option",{value:"top"},"top"),n.createElement("option",{value:"bottom"},"bottom"),n.createElement("option",{value:"auto"},"auto"))),n.createElement(r,{ref:C,dataKey:"id",dataSource:A,onDrop:Y,handle:".handle",chosenClass:"chosen",className:"virtual-list"},function(S,w,J){return n.createElement("div",{className:"list-item"},n.createElement("div",{className:"item-title"},n.createElement("span",{className:"index"},"#",S.index),n.createElement("span",{className:"handle"},"\u2630")),n.createElement("p",null,S.desc))}))},t.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return n=t.sent,t.next=6,e.e(578).then(e.bind(e,27578));case 6:return i=t.sent,r=i.default,t.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return u=t.sent,c=u.getPageData,t.t0=D(),t.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:l});case 18:case"end":return t.stop()}},m)})))),asset:{type:"BLOCK",id:"docs-demo-scrollto-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
import VirtualList from '@/index';
import { getPageData } from '../public/sentence';
import '../global.less';

function Virtual() {
  const virtualRef = React.useRef(null);

  const [list, setList] = React.useState(getPageData(1000, 0));
  const [index, setIndex] = React.useState(20);
  const [align, setAlign] = React.useState('top');

  const handleDrop = (params) => {
    setList(() => params.list);
  }

  const handleChange = (e) => {
    const value = event.target.value;
    index.current = value;
  }

  const scrollToIndex = () => {
    virtualRef.current.scrollToIndex(index, align);
  }

  const stopPropagation = (e) => {
    e.stopPropagation();
  }

  return (
    <div>
      <button onClick={() => scrollToIndex()}>
        scroll to
        <input
          value={index}
          type="number"
          pattern="[0-9]*"
          onChange={(e) => setIndex(e.target.value)}
          onClick={stopPropagation}
        />
        align:
        <select
          value={align}
          onChange={(e) => setAlign(e.target.value)}
          onClick={stopPropagation}
        >
          <option value="top">top</option>
          <option value="bottom">bottom</option>
          <option value="auto">auto</option>
        </select>
      </button>
      <VirtualList
        ref={virtualRef}
        dataKey="id"
        dataSource={list}
        onDrop={handleDrop}
        handle=".handle"
        chosenClass="chosen"
        className="virtual-list"
      >
        {
          (item, index, key) => {
            return (
              <div className="list-item">
                <div className="item-title">
                  <span className="index">#{ item.index }</span>
                  <span className="handle">\u2630</span>
                </div>
                <p>{ item.desc }</p>
              </div>
            )
          }
        }
      </VirtualList>
    </div>
  )
}

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/scrollto",context:{"../global.less":b,"../public/sentence.ts":p,react:o||(o=e.t(_,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":p},renderOpts:{compile:(function(){var m=x()(d()().mark(function i(){var r,u=arguments;return d()().wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return l.next=2,e.e(306).then(e.bind(e,12306));case 2:return l.abrupt("return",(r=l.sent).default.apply(r,u));case 3:case"end":return l.stop()}},i)}));function n(){return m.apply(this,arguments)}return n})()}}}}),77052:(function(h,a,e){var o;e.r(a),e.d(a,{demos:function(){return y}});var v=e(55420),d=e.n(v),P=e(11604),E=e.n(P),T=e(65705),D=e.n(T),M=e(98312),x=e.n(M),_=e(96540),b=e(77040),p=e(86379),y={"docs-demo-table-demo-0":{component:_.memo(_.lazy(x()(d()().mark(function m(){var n,i,r,u,c,l,O;return d()().wrap(function(I){for(;;)switch(I.prev=I.next){case 0:return O=function(){var s=n.useState(c(1e3,0)),L=E()(s,2),A=L[0],R=L[1],g=function(B){R(function(){return B.list})};return n.createElement(r,{dataKey:"id",dataSource:A,onDrop:g,handle:".handle",tableMode:!0,header:l(),chosenClass:"chosen",className:"virtual-table"},function(f,B,k){return n.createElement("tr",null,n.createElement("td",null,n.createElement("span",{className:"index"},"#",f.index),n.createElement("span",{className:"handle"},"\u2630")),n.createElement("td",null,f.name),n.createElement("td",null,f.desc))})},I.next=3,Promise.resolve().then(e.t.bind(e,96540,19));case 3:return n=I.sent,I.next=6,e.e(578).then(e.bind(e,27578));case 6:return i=I.sent,r=i.default,I.next=10,Promise.resolve().then(e.bind(e,86379));case 10:return u=I.sent,c=u.getPageData,I.t0=D(),I.next=15,Promise.resolve().then(e.bind(e,77040));case 15:return I.t1=I.sent,(0,I.t0)(I.t1),l=function(){return n.createElement("thead",{style:{position:"sticky",top:0,zIndex:1,backgroundColor:"grey"}},n.createElement("tr",null,n.createElement("th",{style:{width:"15%"}},"index"),n.createElement("th",{style:{width:"25%"}},"name"),n.createElement("th",{style:{width:"60%"}},"content")))},I.abrupt("return",{default:O});case 19:case"end":return I.stop()}},m)})))),asset:{type:"BLOCK",id:"docs-demo-table-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
import VirtualList from '@/index';
import { getPageData } from '../public/sentence';
import '../global.less';

const Header = () => {
  return (
    <thead style={{ position: 'sticky', top: 0, zIndex: 1, backgroundColor: 'grey' }}>
      <tr>
        <th style={{ width: '15%' }}>index</th>
        <th style={{ width: '25%' }}>name</th>
        <th style={{ width: '60%' }}>content</th>
      </tr>
    </thead>
  )
}

function Virtual() {

  const [list, setList] = React.useState(getPageData(1000, 0));

  const handleDrop = (params) => {
    setList(() => params.list);
  }

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      onDrop={handleDrop}
      handle=".handle"
      tableMode={true}
      header={Header()}
      chosenClass="chosen"
      className="virtual-table"
    >
      {
        (item, index, key) => {
          return (
            <tr>
              <td>
                <span className="index">#{ item.index }</span>
                <span className="handle">\u2630</span>
              </td>
              <td>{ item.name }</td>
              <td>{ item.desc }</td>
            </tr>
          )
        }
      }
    </VirtualList>
  )
}

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(42484).A},"../public/sentence.ts":{type:"FILE",value:e(66790).A}},entry:"index.jsx"},routeId:"docs/demo/table",context:{"../global.less":b,"../public/sentence.ts":p,react:o||(o=e.t(_,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":p},renderOpts:{compile:(function(){var m=x()(d()().mark(function i(){var r,u=arguments;return d()().wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return l.next=2,e.e(306).then(e.bind(e,12306));case 2:return l.abrupt("return",(r=l.sent).default.apply(r,u));case 3:case"end":return l.stop()}},i)}));function n(){return m.apply(this,arguments)}return n})()}}}}),46724:(function(h,a,e){e.r(a),e.d(a,{demos:function(){return v}});var o=e(96540),v={}}),11913:(function(h,a,e){e.r(a),e.d(a,{demos:function(){return v}});var o=e(96540),v={}}),19569:(function(h,a,e){e.r(a),e.d(a,{demos:function(){return v}});var o=e(96540),v={}}),48883:(function(h,a,e){e.r(a),e.d(a,{demos:function(){return v}});var o=e(96540),v={}}),56060:(function(h,a,e){e.r(a),e.d(a,{demos:function(){return v}});var o=e(96540),v={}}),86379:(function(h,a,e){e.r(a),e.d(a,{getPageData:function(){return d},getSentences:function(){return P}});var o=e(1315),v=e.n(o);function d(_,b){for(var p=[],y=0;y<_;y++){var m=b+y;p.push({index:m,name:v().Random.name(),id:E(m),desc:P()})}return p}function P(){for(var _=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,p=x[v().Random.pick([0,1,2])],y=[],m=v().Random.integer(_,b);m--;)y.push(v().Random.pick(p));return y.join(". ")+"."}function E(_){return"".concat(_,"$").concat(Math.random().toString(16).substr(9))}var T=["I messed up tonight I lost another fight","I still mess up but I'll just start again","I keep falling down I keep on hitting the ground","I always get up now to see what's next","Birds don't just fly they fall down and get up","Nobody learns without getting it won","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","Look at how far you've come you filled your heart with love","Baby you've done enough that cut your breath","Don't beat yourself up don't need to run so fast","Sometimes we come last but we did our best","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","I'll keep on making those new mistakes","I'll keep on making them every day","Those new mistakes"],D=["I will run I will climb I will soar","I'm undefeated","Jumping out of my skin pull the chord","Yeah I believe it","The past is everything we were don't make us who we are","So I'll dream until I make it real and all I see is stars","It's not until you fall that you fly","When your dreams come alive you're unstoppable","Take a shot chase the sun find the beautiful","We will glow in the dark turning dust to gold","And we'll dream it possible","And we'll dream it possible","I will chase I will reach I will fly","Until I'm breaking until I'm breaking","Out of my cage like a bird in the night","I know I'm changing I know I'm changing","In into something big better than before","And if it takes takes a thousand lives","Then it's worth fighting for","It's not until you fall that you fly","When your dreams come alive you're unstoppable","Take a shot chase the sun find the beautiful","We will glow in the dark turning dust to gold","And we'll dream it possible","It possible","From the bottom to the top","We're sparking wild fire's","Never quit and never stop","The rest of our lives","From the bottom to the top","We're sparking wild fire's","Never quit and never stop","It's not until you fall that you fly","When your dreams come alive you're unstoppable","Take a shot chase the sun find the beautiful","We will glow in the dark turning dust to gold","And we'll dream it possible","And we'll dream it possible"],M=["I can almost see it","That dream I'm dreamin' but","There's a voice inside my head saying","You'll never reach it","Every step I'm taking","Every move I make feels","Lost with no direction","My faith is shakin","But I I gotta keep tryin","Gotta keep my head held high","There's always gonna be another mountain","I'm always gonna wanna make it move","Always gonna be an uphill battle","Sometimes I'm gonna have to lose","Ain't about how fast I get there","Ain't about what's waitin on the other side","It's the climb","The struggles I'm facing","The chances I'm taking","Sometimes might knock me down but","No I'm not breaking","I may not know it","But these are the moments that","I'm gonna remember most yeah","Just gotta keep going","And I I gotta be strong","Just keep pushing on 'cause","There's always gonna be another mountain","I'm always gonna wanna make it move","Always gonna be an uphill battle","But Sometimes I'm gonna have to lose","Ain't about how fast I get there","Ain't about what's waitin on the other side","It's the climb","Yeah-yeah","There's always gonna be another mountain","I'm always gonna wanna make it move","Always gonna be an uphill battle","Sometimes you're gonna have to lose","Ain't about how fast I get there","Ain't about what's waitin on the other side","It's the climb","Yeah-yeah-yea","Keep on moving","Keep climbing","Keep the faith","Baby It's all about","It's all about the climb","Keep your faith","Whoa O Whoa"],x=[T,D,M]}),77040:(function(h,a,e){e.r(a)}),23318:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),22393:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),69407:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),40664:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),21956:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),56322:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),10760:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),54628:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),65356:(function(h,a,e){e.r(a);const o=[{value:"onTop",paraId:0},{value:"Called when the list scrolls to the top.",paraId:1,tocIndex:1},{value:"onBottom",paraId:0},{value:"Called when the list scrolls to the bottom.",paraId:2,tocIndex:2},{value:"onScroll",paraId:0},{value:"Called when the list scrolls.",paraId:3,tocIndex:3},{value:`const {
  top,
  bottom,
  offset,
  direction,
} = scrollEvent;
`,paraId:4,tocIndex:3},{value:"top",paraId:5,tocIndex:3},{value:": whether the scroll position reached the top",paraId:5,tocIndex:3},{value:"bottom",paraId:5,tocIndex:3},{value:": whether the scroll position reached the bottom",paraId:5,tocIndex:3},{value:"offset",paraId:5,tocIndex:3},{value:": current scroll offset",paraId:5,tocIndex:3},{value:"direction",paraId:5,tocIndex:3},{value:": ",paraId:5,tocIndex:3},{value:"FRONT",paraId:5,tocIndex:3},{value:", ",paraId:5,tocIndex:3},{value:"BEHIND",paraId:5,tocIndex:3},{value:", or ",paraId:5,tocIndex:3},{value:"STATIONARY",paraId:5,tocIndex:3},{value:"onDrag",paraId:0},{value:"Called when dragging starts.",paraId:6,tocIndex:4},{value:`const {
  item,
  key,
  index,
  event,
} = dragEvent;
`,paraId:7,tocIndex:4},{value:"onDrop",paraId:0},{value:"Called when dragging completes.",paraId:8,tocIndex:5},{value:`const {
  key,
  item,
  list,
  event,
  changed,
  oldList,
  oldIndex,
  newIndex,
} = dropEvent;
`,paraId:9,tocIndex:5},{value:"onRangeChange",paraId:0},{value:"Called when the list rendering range changes.",paraId:10,tocIndex:6},{value:`const {
  start,
  end,
  front,
  behind,
} = range;
`,paraId:11,tocIndex:6}];e.d(a,["texts",0,o])}),34645:(function(h,a,e){e.r(a);const o=[{value:"Get an instance with ",paraId:0,tocIndex:0},{value:"ref",paraId:0,tocIndex:0},{value:" and call the methods below:",paraId:0,tocIndex:0},{value:`import * as React from 'react';
import VirtualList, { type VirtualListHandle } from 'react-virtual-sortable';

const ref = React.useRef<VirtualListHandle>(null);

<VirtualList
  ref={ref}
  dataKey="id"
  dataSource={list}
  style={{ height: '500px' }}
>
  {(item) => <div>{item.text}</div>}
</VirtualList>;

ref.current?.scrollToBottom();
`,paraId:1,tocIndex:0},{value:"getSize(key): number",paraId:2},{value:"Get the size of the current item by unique key value.",paraId:3,tocIndex:1},{value:"getOffset(): number",paraId:2},{value:"Get the current scroll offset.",paraId:4,tocIndex:2},{value:"getClientSize(): number",paraId:2},{value:"Get the scrollable element client viewport size (",paraId:5,tocIndex:3},{value:"offsetWidth",paraId:5,tocIndex:3},{value:" or ",paraId:5,tocIndex:3},{value:"offsetHeight",paraId:5,tocIndex:3},{value:").",paraId:5,tocIndex:3},{value:"getScrollSize(): number",paraId:2},{value:"Get all scroll size (",paraId:6,tocIndex:4},{value:"scrollHeight",paraId:6,tocIndex:4},{value:" or ",paraId:6,tocIndex:4},{value:"scrollWidth",paraId:6,tocIndex:4},{value:").",paraId:6,tocIndex:4},{value:"scrollToTop()",paraId:2},{value:"Scroll to the top of the list.",paraId:7,tocIndex:5},{value:"scrollToBottom()",paraId:2},{value:"Scroll to the bottom of the list.",paraId:8,tocIndex:6},{value:"scrollToKey(key, align?: 'top' | 'bottom' | 'auto')",paraId:2},{value:"Scroll to the specified ",paraId:9,tocIndex:7},{value:"dataKey",paraId:9,tocIndex:7},{value:" position.",paraId:9,tocIndex:7},{value:"scrollToIndex(index, align?: 'top' | 'bottom' | 'auto')",paraId:2},{value:"Scroll to the specified ",paraId:10,tocIndex:8},{value:"index",paraId:10,tocIndex:8},{value:" position.",paraId:10,tocIndex:8},{value:"scrollToOffset(offset)",paraId:2},{value:"Scroll to the specified offset.",paraId:11,tocIndex:9}];e.d(a,["texts",0,o])}),65277:(function(h,a,e){e.r(a);const o=[{value:"dataSource",paraId:0},{value:"Type",paraId:1,tocIndex:1},{value:"Default",paraId:1,tocIndex:1},{value:"Required",paraId:1,tocIndex:1},{value:"Array",paraId:1,tocIndex:1},{value:"[]",paraId:1,tocIndex:1},{value:"true",paraId:1,tocIndex:1},{value:"The data that needs to be rendered.",paraId:2,tocIndex:1},{value:"dataKey",paraId:0},{value:"Type",paraId:3,tocIndex:2},{value:"Default",paraId:3,tocIndex:2},{value:"Required",paraId:3,tocIndex:2},{value:"String",paraId:3,tocIndex:2},{value:" / ",paraId:3,tocIndex:2},{value:"Function",paraId:3,tocIndex:2},{value:"undefined",paraId:3,tocIndex:2},{value:"true",paraId:3,tocIndex:2},{value:"The unique identifier of each piece of data. A string path supports nested keys, for example ",paraId:4,tocIndex:2},{value:"a.b.c",paraId:4,tocIndex:2},{value:".",paraId:4,tocIndex:2},{value:`// String
dataKey: 'id'

// Function
dataKey: (item) => item.id
`,paraId:5,tocIndex:2},{value:"draggable",paraId:0},{value:"Type",paraId:6,tocIndex:3},{value:"Default",paraId:6,tocIndex:3},{value:"String",paraId:6,tocIndex:3},{value:'[role="item"]',paraId:6,tocIndex:3},{value:"Specifies which items inside the element should be draggable.",paraId:7,tocIndex:3},{value:"keeps",paraId:0},{value:"Type",paraId:8,tocIndex:4},{value:"Default",paraId:8,tocIndex:4},{value:"Number",paraId:8,tocIndex:4},{value:"30",paraId:8,tocIndex:4},{value:"The number of items rendered by the virtual scroll.",paraId:9,tocIndex:4},{value:"size",paraId:0},{value:"Type",paraId:10,tocIndex:5},{value:"Default",paraId:10,tocIndex:5},{value:"Number",paraId:10,tocIndex:5},{value:"undefined",paraId:10,tocIndex:5},{value:"The estimated height of each piece of data. If omitted, the size is measured automatically.",paraId:11,tocIndex:5},{value:"buffer",paraId:0},{value:"Type",paraId:12,tocIndex:6},{value:"Default",paraId:12,tocIndex:6},{value:"Number",paraId:12,tocIndex:6},{value:"Math.round(keeps / 3)",paraId:12,tocIndex:6},{value:"Buffer size to detect range change.",paraId:13,tocIndex:6},{value:"handle",paraId:0},{value:"Type",paraId:14,tocIndex:7},{value:"Default",paraId:14,tocIndex:7},{value:"String / Function",paraId:14,tocIndex:7},{value:"undefined",paraId:14,tocIndex:7},{value:"Drag handle selector or predicate within list items.",paraId:15,tocIndex:7},{value:"group",paraId:0},{value:"Type",paraId:16,tocIndex:8},{value:"Default",paraId:16,tocIndex:8},{value:"Object/String",paraId:16,tocIndex:8},{value:"undefined",paraId:16,tocIndex:8},{value:"Drag between groups with the same group name.",paraId:17,tocIndex:8},{value:`string: 'name'
object: {
  name: 'group',
  put: true | false,
  pull: true | false | 'clone',
  revertDrag: true | false
}
`,paraId:18,tocIndex:8},{value:"scroller",paraId:0},{value:"Type",paraId:19,tocIndex:9},{value:"Default",paraId:19,tocIndex:9},{value:"Document | HTMLElement",paraId:19,tocIndex:9},{value:"undefined",paraId:19,tocIndex:9},{value:"The scroll element of the virtual list. By default the component root element is used. Pass ",paraId:20,tocIndex:9},{value:"document",paraId:20,tocIndex:9},{value:" to use the window scroll container.",paraId:20,tocIndex:9},{value:"direction",paraId:0},{value:"Type",paraId:21,tocIndex:10},{value:"Default",paraId:21,tocIndex:10},{value:"vertical | horizontal",paraId:21,tocIndex:10},{value:"vertical",paraId:21,tocIndex:10},{value:"Virtual list scroll direction",paraId:22,tocIndex:10},{value:"tableMode",paraId:0},{value:"Type",paraId:23,tocIndex:11},{value:"Default",paraId:23,tocIndex:11},{value:"Boolean",paraId:23,tocIndex:11},{value:"false",paraId:23,tocIndex:11},{value:"Display with table, tbody and tr element.",paraId:24,tocIndex:11},{value:"keepOffset",paraId:0},{value:"Type",paraId:25,tocIndex:12},{value:"Default",paraId:25,tocIndex:12},{value:"Boolean",paraId:25,tocIndex:12},{value:"false",paraId:25,tocIndex:12},{value:"When scrolling up to load earlier data, keep the current visual position stable after the new items are prepended.",paraId:26,tocIndex:12},{value:"lockAxis",paraId:0},{value:"Type",paraId:27,tocIndex:13},{value:"Default",paraId:27,tocIndex:13},{value:"x | y",paraId:27,tocIndex:13},{value:"-",paraId:27,tocIndex:13},{value:"Axis on which dragging will be locked.",paraId:28,tocIndex:13},{value:"debounceTime",paraId:0},{value:"Type",paraId:29,tocIndex:14},{value:"Default",paraId:29,tocIndex:14},{value:"Number",paraId:29,tocIndex:14},{value:"undefined",paraId:29,tocIndex:14},{value:"Scroll debounce time.",paraId:30,tocIndex:14},{value:"throttleTime",paraId:0},{value:"Type",paraId:31,tocIndex:15},{value:"Default",paraId:31,tocIndex:15},{value:"Number",paraId:31,tocIndex:15},{value:"undefined",paraId:31,tocIndex:15},{value:"Scroll throttle time.",paraId:32,tocIndex:15},{value:"sortable",paraId:0},{value:"Type",paraId:33,tocIndex:16},{value:"Default",paraId:33,tocIndex:16},{value:"Boolean",paraId:33,tocIndex:16},{value:"true",paraId:33,tocIndex:16},{value:"Whether the current list can be sorted by dragging.",paraId:34,tocIndex:16},{value:"disabled",paraId:0},{value:"Type",paraId:35,tocIndex:17},{value:"Default",paraId:35,tocIndex:17},{value:"Boolean",paraId:35,tocIndex:17},{value:"false",paraId:35,tocIndex:17},{value:"Disables the sortable if set to true.",paraId:36,tocIndex:17},{value:"animation",paraId:0},{value:"Type",paraId:37,tocIndex:18},{value:"Default",paraId:37,tocIndex:18},{value:"Number",paraId:37,tocIndex:18},{value:"150",paraId:37,tocIndex:18},{value:"Animation speed moving items when sorting.",paraId:38,tocIndex:18},{value:"autoScroll",paraId:0},{value:"Type",paraId:39,tocIndex:19},{value:"Default",paraId:39,tocIndex:19},{value:"Boolean",paraId:39,tocIndex:19},{value:"true",paraId:39,tocIndex:19},{value:"Automatic scrolling when moving to the edge of the container.",paraId:40,tocIndex:19},{value:"scrollSpeed",paraId:0},{value:"Type",paraId:41,tocIndex:20},{value:"Default",paraId:41,tocIndex:20},{value:"Object",paraId:41,tocIndex:20},{value:"{ x: 10, y: 10 }",paraId:41,tocIndex:20},{value:"Vertical&Horizontal scrolling speed (px).",paraId:42,tocIndex:20},{value:"scrollThreshold",paraId:0},{value:"Type",paraId:43,tocIndex:21},{value:"Default",paraId:43,tocIndex:21},{value:"Number",paraId:43,tocIndex:21},{value:"55",paraId:43,tocIndex:21},{value:"Threshold to trigger autoscroll.",paraId:44,tocIndex:21},{value:"delay",paraId:0},{value:"Type",paraId:45,tocIndex:22},{value:"Default",paraId:45,tocIndex:22},{value:"Number",paraId:45,tocIndex:22},{value:"undefined",paraId:45,tocIndex:22},{value:"Time in milliseconds to define when the sorting should start.",paraId:46,tocIndex:22},{value:"delayOnTouchOnly",paraId:0},{value:"Type",paraId:47,tocIndex:23},{value:"Default",paraId:47,tocIndex:23},{value:"Boolean",paraId:47,tocIndex:23},{value:"false",paraId:47,tocIndex:23},{value:"Only delay on press if user is using touch.",paraId:48,tocIndex:23},{value:"appendToBody",paraId:0},{value:"Type",paraId:49,tocIndex:24},{value:"Default",paraId:49,tocIndex:24},{value:"Boolean",paraId:49,tocIndex:24},{value:"false",paraId:49,tocIndex:24},{value:"Appends the ghost element into the document's body.",paraId:50,tocIndex:24},{value:"dropOnAnimationEnd",paraId:0},{value:"Type",paraId:51,tocIndex:25},{value:"Default",paraId:51,tocIndex:25},{value:"Boolean",paraId:51,tocIndex:25},{value:"true",paraId:51,tocIndex:25},{value:"Whether to trigger the drop event when the animation ends.",paraId:52,tocIndex:25},{value:"rootTag",paraId:0},{value:"Type",paraId:53,tocIndex:26},{value:"Default",paraId:53,tocIndex:26},{value:"String",paraId:53,tocIndex:26},{value:"div",paraId:53,tocIndex:26},{value:"Label type for root element.",paraId:54,tocIndex:26},{value:"wrapTag",paraId:0},{value:"Type",paraId:55,tocIndex:27},{value:"Default",paraId:55,tocIndex:27},{value:"String",paraId:55,tocIndex:27},{value:"div",paraId:55,tocIndex:27},{value:"Label type for list wrap element.",paraId:56,tocIndex:27},{value:"wrapClass",paraId:0},{value:"Type",paraId:57,tocIndex:28},{value:"Default",paraId:57,tocIndex:28},{value:"String",paraId:57,tocIndex:28},{value:"undefined",paraId:57,tocIndex:28},{value:"The class name of the list wrap element.",paraId:58,tocIndex:28},{value:"wrapStyle",paraId:0},{value:"Type",paraId:59,tocIndex:29},{value:"Default",paraId:59,tocIndex:29},{value:"Object",paraId:59,tocIndex:29},{value:"{}",paraId:59,tocIndex:29},{value:"The style of the list wrap element.",paraId:60,tocIndex:29},{value:"ghostClass",paraId:0},{value:"Type",paraId:61,tocIndex:30},{value:"Default",paraId:61,tocIndex:30},{value:"String",paraId:61,tocIndex:30},{value:"undefined",paraId:61,tocIndex:30},{value:"The class name of the mask element when dragging.",paraId:62,tocIndex:30},{value:"ghostStyle",paraId:0},{value:"Type",paraId:63,tocIndex:31},{value:"Default",paraId:63,tocIndex:31},{value:"Object",paraId:63,tocIndex:31},{value:"{}",paraId:63,tocIndex:31},{value:"The style of the mask element when dragging.",paraId:64,tocIndex:31},{value:"chosenClass",paraId:0},{value:"Type",paraId:65,tocIndex:32},{value:"Default",paraId:65,tocIndex:32},{value:"String",paraId:65,tocIndex:32},{value:"undefined",paraId:65,tocIndex:32},{value:"The class name of the chosen item.",paraId:66,tocIndex:32},{value:"placeholderClass",paraId:0},{value:"Type",paraId:67,tocIndex:33},{value:"Default",paraId:67,tocIndex:33},{value:"String",paraId:67,tocIndex:33},{value:"undefined",paraId:67,tocIndex:33},{value:"The class name of the drop placeholder.",paraId:68,tocIndex:33},{value:"header",paraId:0},{value:"Type",paraId:69,tocIndex:34},{value:"Default",paraId:69,tocIndex:34},{value:"ReactNode",paraId:69,tocIndex:34},{value:"undefined",paraId:69,tocIndex:34},{value:"Content rendered before the virtual list.",paraId:70,tocIndex:34},{value:"footer",paraId:0},{value:"Type",paraId:71,tocIndex:35},{value:"Default",paraId:71,tocIndex:35},{value:"ReactNode",paraId:71,tocIndex:35},{value:"undefined",paraId:71,tocIndex:35},{value:"Content rendered after the virtual list, commonly used for loading indicators.",paraId:72,tocIndex:35}];e.d(a,["texts",0,o])}),16259:(function(h,a,e){e.r(a);const o=[{value:`$ npm i react-virtual-sortable
`,paraId:0},{value:`$ yarn add react-virtual-sortable
`,paraId:1},{value:`import * as React from 'react';
import VirtualList from 'react-virtual-sortable';

function Virtual() {
  const [list, setList] = React.useState([
    { id: '1', text: 'a' },
    { id: '2', text: 'b' },
  ]);

  const onDrop = (event) => {
    // dnd complete
    setList(event.list);
  };

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      handle=".handle"
      onDrop={onDrop}
      style={{ height: '500px' }}
    >
      {(item, index) => (
        <div className="item">
          <span className="handle">{index}</span>
          {item.text}
        </div>
      )}
    </VirtualList>
  );
}
`,paraId:2,tocIndex:2}];e.d(a,["texts",0,o])}),82292:(function(h,a,e){e.r(a);const o=[];e.d(a,["texts",0,o])}),42484:(function(h,a){a.A=`@import (reference) '~dumi/theme-default/styles/variables.less';

:root {
  --docs-bg: @c-site-bg;
  --docs-bg-subtle: @c-border-light;
  --docs-code-bg: #fff;
  --docs-border: @c-border;
  --docs-text: @c-text;
  --docs-text-muted: @c-text-note;
  --docs-accent: @c-primary;
  --docs-on-accent: #fff;
}

@{dark-selector} {
  --docs-bg: @c-site-bg-dark;
  --docs-bg-subtle: lighten(@c-site-bg-dark, 6%);
  --docs-code-bg: lighten(@c-site-bg-dark, 10%);
  --docs-border: @c-border-dark;
  --docs-text: @c-text-dark;
  --docs-text-muted: @c-text-dark;
  --docs-accent: @c-primary;
  --docs-on-accent: #fff;
  color-scheme: dark;
}

html {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial,
    sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
}

tr {
  border-top: 1px solid var(--docs-border);
  transition: background-color .5s;
}

th {
  text-align: left;
  font-size: 14px;
  font-weight: 600;
}

th,
td {
  border: 1px solid var(--docs-border);
  padding: 8px 16px;
}

.flex {
  display: flex;
}

.flex-1 {
  flex: 1;
}

.align-center {
  align-items: center;
}

.justify-center {
  justify-content: center;
}

.a-i-c {
  align-items: center;
}

.j-c-s {
  justify-content: space-between;
}

.virtual-list {
  height: 500px;
  padding: 5px;
  font-size: 14px;
}

.horizontal-list {
  height: 500px;
  display: flex;
  padding: 5px;
}

.virtual-table {
  height: 500px;
  display: block;
  border-collapse: collapse;
  margin: 20px 0;
  overflow-x: auto;
}

.list-item {
  position: relative;
  border-radius: 5px;
  box-shadow: 0px 2px 10px -5px var(--docs-accent);
  padding: 16px;
}

.item-title {
  display: flex;
  justify-content: space-between;
}

.index {
  float: left;
}

.handle {
  cursor: grab;
  text-align: right;
}

.chosen {
  box-shadow: 0px 0px 0px 2px var(--docs-accent);
}

.loading {
  position: relative;
  width: 30px;
  height: 30px;
  border: 2px solid var(--docs-text);
  border-top-color: var(--docs-bg-subtle);
  border-right-color: var(--docs-bg-subtle);
  border-bottom-color: var(--docs-bg-subtle);
  border-radius: 100%;

  animation: circle infinite 0.75s linear;
}

@keyframes circle {
  0% {
    transform: rotate(0);
  }
  100% {
    transform: rotate(360deg);
  }
}

.chat {
  max-width: 720px;
  border: 1px solid var(--docs-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--docs-bg);
  color: var(--docs-text);

  .chat-header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--docs-border);
    background: var(--docs-bg-subtle);

    h3 {
      margin: 0;
      font-size: 16px;
    }

    p {
      margin: 4px 0 0;
      font-size: 12px;
      color: var(--docs-text-muted);
    }
  }

  .status {
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    color: var(--docs-accent);
    background: var(--docs-code-bg);

    &.busy {
      opacity: 0.7;
    }
  }

  .chat-list {
    height: 520px;
    overflow: hidden auto;
    background: var(--docs-bg);
  }

  .chat-content {
    min-height: 100%;
    padding: 8px 0;
  }

  .chat-row {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    padding: 8px 20px;

    &.mine {
      flex-direction: row-reverse;
    }
  }

  .avatar {
    flex: 0 0 32px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 13px;
    color: var(--docs-text);
    background: var(--docs-code-bg);
  }

  .mine .avatar {
    color: var(--docs-on-accent);
    background: var(--docs-accent);
  }

  .bubble {
    max-width: 75%;
    padding: 10px 14px;
    border: 1px solid var(--docs-border);
    border-radius: 14px;
    background: var(--docs-bg-subtle);

    p {
      margin: 4px 0 0;
      line-height: 20px;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  }

  .mine .bubble {
    color: var(--docs-on-accent);
    border-color: transparent;
    background: var(--docs-accent);
  }

  .meta {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 11px;
    line-height: 16px;
    color: var(--docs-text-muted);
  }

  .mine .meta {
    color: var(--docs-on-accent);
  }

  .history-hint {
    position: sticky;
    bottom: 0;
    padding: 8px 20px;
    border-top: 1px solid var(--docs-border);
    font-size: 12px;
    text-align: center;
    color: var(--docs-text-muted);
    background: var(--docs-bg);
  }

  .composer {
    gap: 12px;
    padding: 14px 20px;
    border-top: 1px solid var(--docs-border);
    background: var(--docs-bg-subtle);
  }

  .composer input {
    flex: 1;
    min-width: 0;
    height: 38px;
    padding: 0 12px;
    border: 1px solid var(--docs-border);
    border-radius: 8px;
    outline: none;
    font: inherit;
    color: var(--docs-text);
    background: var(--docs-bg);
  }

  .composer button {
    height: 38px;
    padding: 0 18px;
    border: 0;
    border-radius: 8px;
    font: inherit;
    font-weight: 600;
    color: var(--docs-on-accent);
    background: var(--docs-accent);
    cursor: pointer;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
}
`}),66790:(function(h,a){a.A=`import Mock from 'mockjs';

export function getPageData(count: number, currentLength: number) {
  const DataItems = [];
  for (let i = 0; i < count; i++) {
    const index = currentLength + i;
    DataItems.push({
      index,
      name: Mock.Random.name(),
      id: getUniqueId(index),
      desc: getSentences(),
    });
  }
  return DataItems;
}

export function getSentences(min = 1, max = 6) {
  const sentences = sentenceArray[Mock.Random.pick([0, 1, 2])];
  const results = [];

  let counts = Mock.Random.integer(min, max);
  while (counts--) {
    results.push(Mock.Random.pick(sentences));
  }
  return results.join('. ') + '.';
}

function getUniqueId(prefix: string | number) {
  return \`\${prefix}$\${Math.random().toString(16).substr(9)}\`;
}

// Try Everything (From Zootopia)
const sentence1 = [
  'I messed up tonight I lost another fight',
  "I still mess up but I'll just start again",
  'I keep falling down I keep on hitting the ground',
  "I always get up now to see what's next",
  "Birds don't just fly they fall down and get up",
  'Nobody learns without getting it won',
  "I won't give up no I won't give in",
  "Till I reach the end and then I'll start again",
  "No I won't leave I wanna try everything",
  'I wanna try even though I could fail',
  "I won't give up no I won't give in",
  "Till I reach the end and then I'll start again",
  "No I won't leave I wanna try everything",
  'I wanna try even though I could fail',
  "Look at how far you've come you filled your heart with love",
  "Baby you've done enough that cut your breath",
  "Don't beat yourself up don't need to run so fast",
  'Sometimes we come last but we did our best',
  "I won't give up no I won't give in",
  "Till I reach the end and then I'll start again",
  "No I won't leave I wanna try everything",
  'I wanna try even though I could fail',
  "I won't give up no I won't give in",
  "Till I reach the end and then I'll start again",
  "No I won't leave I wanna try everything",
  'I wanna try even though I could fail',
  "I'll keep on making those new mistakes",
  "I'll keep on making them every day",
  'Those new mistakes',
];

// Dream It Possible (From Delacey)
const sentence2 = [
  'I will run I will climb I will soar',
  "I'm undefeated",
  'Jumping out of my skin pull the chord',
  'Yeah I believe it',
  "The past is everything we were don't make us who we are",
  "So I'll dream until I make it real and all I see is stars",
  "It's not until you fall that you fly",
  "When your dreams come alive you're unstoppable",
  'Take a shot chase the sun find the beautiful',
  'We will glow in the dark turning dust to gold',
  "And we'll dream it possible",
  "And we'll dream it possible",
  'I will chase I will reach I will fly',
  "Until I'm breaking until I'm breaking",
  'Out of my cage like a bird in the night',
  "I know I'm changing I know I'm changing",
  'In into something big better than before',
  'And if it takes takes a thousand lives',
  "Then it's worth fighting for",
  "It's not until you fall that you fly",
  "When your dreams come alive you're unstoppable",
  'Take a shot chase the sun find the beautiful',
  'We will glow in the dark turning dust to gold',
  "And we'll dream it possible",
  'It possible',
  'From the bottom to the top',
  "We're sparking wild fire's",
  'Never quit and never stop',
  'The rest of our lives',
  'From the bottom to the top',
  "We're sparking wild fire's",
  'Never quit and never stop',
  "It's not until you fall that you fly",
  "When your dreams come alive you're unstoppable",
  'Take a shot chase the sun find the beautiful',
  'We will glow in the dark turning dust to gold',
  "And we'll dream it possible",
  "And we'll dream it possible",
];

// The Climb (From Miley Cyrus)
const sentence3 = [
  'I can almost see it',
  "That dream I'm dreamin' but",
  "There's a voice inside my head saying",
  "You'll never reach it",
  "Every step I'm taking",
  'Every move I make feels',
  'Lost with no direction',
  'My faith is shakin',
  'But I I gotta keep tryin',
  'Gotta keep my head held high',
  "There's always gonna be another mountain",
  "I'm always gonna wanna make it move",
  'Always gonna be an uphill battle',
  "Sometimes I'm gonna have to lose",
  "Ain't about how fast I get there",
  "Ain't about what's waitin on the other side",
  "It's the climb",
  "The struggles I'm facing",
  "The chances I'm taking",
  'Sometimes might knock me down but',
  "No I'm not breaking",
  'I may not know it',
  'But these are the moments that',
  "I'm gonna remember most yeah",
  'Just gotta keep going',
  'And I I gotta be strong',
  "Just keep pushing on 'cause",
  "There's always gonna be another mountain",
  "I'm always gonna wanna make it move",
  'Always gonna be an uphill battle',
  "But Sometimes I'm gonna have to lose",
  "Ain't about how fast I get there",
  "Ain't about what's waitin on the other side",
  "It's the climb",
  'Yeah-yeah',
  "There's always gonna be another mountain",
  "I'm always gonna wanna make it move",
  'Always gonna be an uphill battle',
  "Sometimes you're gonna have to lose",
  "Ain't about how fast I get there",
  "Ain't about what's waitin on the other side",
  "It's the climb",
  'Yeah-yeah-yea',
  'Keep on moving',
  'Keep climbing',
  'Keep the faith',
  "Baby It's all about",
  "It's all about the climb",
  'Keep your faith',
  'Whoa O Whoa',
];

const sentenceArray = [sentence1, sentence2, sentence3];
`})}]);
