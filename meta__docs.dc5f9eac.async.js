"use strict";(self.webpackChunkreact_virtual_sortable=self.webpackChunkreact_virtual_sortable||[]).push([[904],{88517:function(p,n,e){var l;e.r(n),e.d(n,{demos:function(){return y}});var v=e(15009),s=e.n(v),x=e(5574),D=e.n(x),P=e(49677),T=e.n(P),O=e(99289),f=e.n(O),m=e(67294),b=e(58940),h=e(20408),y={"docs-demo-basic-demo-0":{component:m.memo(m.lazy(f()(s()().mark(function c(){var a,d,o,u,_,r;return s()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return r=function(){var j=a.useState(_(1e3,0)),i=D()(j,2),M=i[0],R=i[1],L=function(g){R(function(){return g.list})};return a.createElement(o,{dataKey:"id",dataSource:M,onDrop:L,handle:".handle",chosenClass:"chosen",className:"virtual-list"},function(E,g,C){return a.createElement("div",{className:"list-item"},a.createElement("div",{className:"item-title"},a.createElement("span",{className:"index"},"#",E.index),a.createElement("span",{className:"handle"},"\u2630")),a.createElement("p",null,E.desc))})},t.next=3,Promise.resolve().then(e.t.bind(e,67294,19));case 3:return a=t.sent,t.next=6,e.e(643).then(e.bind(e,66643));case 6:return d=t.sent,o=d.default,t.next=10,Promise.resolve().then(e.bind(e,20408));case 10:return u=t.sent,_=u.getPageData,t.t0=T(),t.next=15,Promise.resolve().then(e.bind(e,58940));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:r});case 18:case"end":return t.stop()}},c)})))),asset:{type:"BLOCK",id:"docs-demo-basic-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(34596).Z},"../public/sentence.ts":{type:"FILE",value:e(50850).Z}},entry:"index.jsx"},routeId:"docs/demo/basic",context:{"../global.less":b,"../public/sentence.ts":h,react:l||(l=e.t(m,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":h},renderOpts:{compile:function(){var c=f()(s()().mark(function d(){var o,u=arguments;return s()().wrap(function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.e(250).then(e.bind(e,90250));case 2:return r.abrupt("return",(o=r.sent).default.apply(o,u));case 3:case"end":return r.stop()}},d)}));function a(){return c.apply(this,arguments)}return a}()}}}},88858:function(p,n,e){var l;e.r(n),e.d(n,{demos:function(){return y}});var v=e(15009),s=e.n(v),x=e(5574),D=e.n(x),P=e(49677),T=e.n(P),O=e(99289),f=e.n(O),m=e(67294),b=e(58940),h=e(20408),y={"docs-demo-group-demo-0":{component:m.memo(m.lazy(f()(s()().mark(function c(){var a,d,o,u,_,r;return s()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return r=function(){var j=a.useState(_(1e3,0)),i=D()(j,2),M=i[0],R=i[1],L=function(g){R(function(){return g.list})};return a.createElement(o,{dataKey:"id",dataSource:M,onDrop:L,group:"g",handle:".handle",chosenClass:"chosen",className:"virtual-list flex-1"},function(E,g,C){return a.createElement("div",{className:"list-item"},a.createElement("div",{className:"item-title"},a.createElement("span",{className:"index"},"#",E.index),a.createElement("span",{className:"handle"},"\u2630")))})},t.next=3,Promise.resolve().then(e.t.bind(e,67294,19));case 3:return a=t.sent,t.next=6,e.e(643).then(e.bind(e,66643));case 6:return d=t.sent,o=d.default,t.next=10,Promise.resolve().then(e.bind(e,20408));case 10:return u=t.sent,_=u.getPageData,t.t0=T(),t.next=15,Promise.resolve().then(e.bind(e,58940));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:function(){return a.createElement("div",{className:"flex"},a.createElement(r,{key:"g1"}),a.createElement(r,{key:"g2"}))}});case 18:case"end":return t.stop()}},c)})))),asset:{type:"BLOCK",id:"docs-demo-group-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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
};`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(34596).Z},"../public/sentence.ts":{type:"FILE",value:e(50850).Z}},entry:"index.jsx"},routeId:"docs/demo/group",context:{"../global.less":b,"../public/sentence.ts":h,react:l||(l=e.t(m,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":h},renderOpts:{compile:function(){var c=f()(s()().mark(function d(){var o,u=arguments;return s()().wrap(function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.e(250).then(e.bind(e,90250));case 2:return r.abrupt("return",(o=r.sent).default.apply(o,u));case 3:case"end":return r.stop()}},d)}));function a(){return c.apply(this,arguments)}return a}()}}}},39943:function(p,n,e){var l;e.r(n),e.d(n,{demos:function(){return y}});var v=e(15009),s=e.n(v),x=e(5574),D=e.n(x),P=e(49677),T=e.n(P),O=e(99289),f=e.n(O),m=e(67294),b=e(58940),h=e(20408),y={"docs-demo-horizontal-demo-0":{component:m.memo(m.lazy(f()(s()().mark(function c(){var a,d,o,u,_,r;return s()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return r=function(){var j=a.useState(_(1e3,0)),i=D()(j,2),M=i[0],R=i[1],L=function(g){R(function(){return g.list})};return a.createElement(o,{dataKey:"id",dataSource:M,onDrop:L,handle:".handle",direction:"horizontal",chosenClass:"chosen",className:"horizontal-list",wrapStyle:{display:"flex"}},function(E,g,C){return a.createElement("div",{className:"list-item"},a.createElement("div",{className:"item-title"},a.createElement("span",{className:"index"},"#",E.index),a.createElement("span",{className:"handle"},"\u2630")),a.createElement("p",null,E.desc))})},t.next=3,Promise.resolve().then(e.t.bind(e,67294,19));case 3:return a=t.sent,t.next=6,e.e(643).then(e.bind(e,66643));case 6:return d=t.sent,o=d.default,t.next=10,Promise.resolve().then(e.bind(e,20408));case 10:return u=t.sent,_=u.getPageData,t.t0=T(),t.next=15,Promise.resolve().then(e.bind(e,58940));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:r});case 18:case"end":return t.stop()}},c)})))),asset:{type:"BLOCK",id:"docs-demo-horizontal-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(34596).Z},"../public/sentence.ts":{type:"FILE",value:e(50850).Z}},entry:"index.jsx"},routeId:"docs/demo/horizontal",context:{"../global.less":b,"../public/sentence.ts":h,react:l||(l=e.t(m,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":h},renderOpts:{compile:function(){var c=f()(s()().mark(function d(){var o,u=arguments;return s()().wrap(function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.e(250).then(e.bind(e,90250));case 2:return r.abrupt("return",(o=r.sent).default.apply(o,u));case 3:case"end":return r.stop()}},d)}));function a(){return c.apply(this,arguments)}return a}()}}}},60754:function(p,n,e){var l;e.r(n),e.d(n,{demos:function(){return a}});var v=e(15009),s=e.n(v),x=e(19632),D=e.n(x),P=e(5574),T=e.n(P),O=e(49677),f=e.n(O),m=e(99289),b=e.n(m),h=e(67294),y=e(58940),c=e(20408),a={"docs-demo-infinity-demo-0":{component:h.memo(h.lazy(b()(s()().mark(function d(){var o,u,_,r,A,t,I;return s()().wrap(function(i){for(;;)switch(i.prev=i.next){case 0:return I=function(){var R=o.useState(A(50,0)),L=T()(R,2),E=L[0],g=L[1],C=function(){setTimeout(function(){g(function(w){return[].concat(D()(w),D()(A(10,w.length)))})},1e3)},S=function(w){g(function(){return w.list})};return o.createElement(_,{dataKey:"id",dataSource:E,onDrop:S,onBottom:C,footer:t(),handle:".handle",chosenClass:"chosen",className:"virtual-list"},function(W,w,N){return o.createElement("div",{className:"list-item"},o.createElement("div",{className:"item-title"},o.createElement("span",{className:"index"},"#",W.index),o.createElement("span",{className:"handle"},"\u2630")),o.createElement("p",null,W.desc))})},i.next=3,Promise.resolve().then(e.t.bind(e,67294,19));case 3:return o=i.sent,i.next=6,e.e(643).then(e.bind(e,66643));case 6:return u=i.sent,_=u.default,i.next=10,Promise.resolve().then(e.bind(e,20408));case 10:return r=i.sent,A=r.getPageData,i.t0=f(),i.next=15,Promise.resolve().then(e.bind(e,58940));case 15:return i.t1=i.sent,(0,i.t0)(i.t1),t=function(){return o.createElement("div",{className:"flex align-center justify-center",style:{height:"40px"}},o.createElement("div",{className:"loading"}))},i.abrupt("return",{default:I});case 19:case"end":return i.stop()}},d)})))),asset:{type:"BLOCK",id:"docs-demo-infinity-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(34596).Z},"../public/sentence.ts":{type:"FILE",value:e(50850).Z}},entry:"index.jsx"},routeId:"docs/demo/infinity",context:{"../global.less":y,"../public/sentence.ts":c,react:l||(l=e.t(h,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":y,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":c},renderOpts:{compile:function(){var d=b()(s()().mark(function u(){var _,r=arguments;return s()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.e(250).then(e.bind(e,90250));case 2:return t.abrupt("return",(_=t.sent).default.apply(_,r));case 3:case"end":return t.stop()}},u)}));function o(){return d.apply(this,arguments)}return o}()}}}},73265:function(p,n,e){var l;e.r(n),e.d(n,{demos:function(){return y}});var v=e(15009),s=e.n(v),x=e(5574),D=e.n(x),P=e(49677),T=e.n(P),O=e(99289),f=e.n(O),m=e(67294),b=e(58940),h=e(20408),y={"docs-demo-scroller-demo-0":{component:m.memo(m.lazy(f()(s()().mark(function c(){var a,d,o,u,_,r;return s()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return r=function(){var j=a.useState(_(100,0)),i=D()(j,2),M=i[0],R=i[1],L=function(g){R(function(){return g.list})};return a.createElement(o,{dataKey:"id",dataSource:M,onDrop:L,scroller:document,handle:".handle",chosenClass:"chosen"},function(E,g,C){return a.createElement("div",{className:"list-item"},a.createElement("div",{className:"item-title"},a.createElement("span",{className:"index"},"#",E.index),a.createElement("span",{className:"handle"},"\u2630")),a.createElement("p",null,E.desc))})},t.next=3,Promise.resolve().then(e.t.bind(e,67294,19));case 3:return a=t.sent,t.next=6,e.e(643).then(e.bind(e,66643));case 6:return d=t.sent,o=d.default,t.next=10,Promise.resolve().then(e.bind(e,20408));case 10:return u=t.sent,_=u.getPageData,t.t0=T(),t.next=15,Promise.resolve().then(e.bind(e,58940));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:r});case 18:case"end":return t.stop()}},c)})))),asset:{type:"BLOCK",id:"docs-demo-scroller-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(34596).Z},"../public/sentence.ts":{type:"FILE",value:e(50850).Z}},entry:"index.jsx"},routeId:"docs/demo/scroller",context:{"../global.less":b,"../public/sentence.ts":h,react:l||(l=e.t(m,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":h},renderOpts:{compile:function(){var c=f()(s()().mark(function d(){var o,u=arguments;return s()().wrap(function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.e(250).then(e.bind(e,90250));case 2:return r.abrupt("return",(o=r.sent).default.apply(o,u));case 3:case"end":return r.stop()}},d)}));function a(){return c.apply(this,arguments)}return a}()}}}},92235:function(p,n,e){var l;e.r(n),e.d(n,{demos:function(){return y}});var v=e(15009),s=e.n(v),x=e(5574),D=e.n(x),P=e(49677),T=e.n(P),O=e(99289),f=e.n(O),m=e(67294),b=e(20408),h=e(58940),y={"docs-demo-scrollto-demo-0":{component:m.memo(m.lazy(f()(s()().mark(function c(){var a,d,o,u,_,r;return s()().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return r=function(){var j=a.useRef(null),i=a.useState(_(1e3,0)),M=D()(i,2),R=M[0],L=M[1],E=a.useState(20),g=D()(E,2),C=g[0],S=g[1],W=a.useState("top"),w=D()(W,2),N=w[0],$=w[1],F=function(K){L(function(){return K.list})},z=function(K){var V=event.target.value;C.current=V},k=function(){j.current.scrollToIndex(C,N)},U=function(K){K.stopPropagation()};return a.createElement("div",null,a.createElement("button",{onClick:function(){return k()}},"scroll to",a.createElement("input",{value:C,type:"number",pattern:"[0-9]*",onChange:function(K){return S(K.target.value)},onClick:U}),"align:",a.createElement("select",{value:N,onChange:function(K){return $(K.target.value)},onClick:U},a.createElement("option",{value:"top"},"top"),a.createElement("option",{value:"bottom"},"bottom"),a.createElement("option",{value:"auto"},"auto"))),a.createElement(o,{ref:j,dataKey:"id",dataSource:R,onDrop:F,handle:".handle",chosenClass:"chosen",className:"virtual-list"},function(B,K,V){return a.createElement("div",{className:"list-item"},a.createElement("div",{className:"item-title"},a.createElement("span",{className:"index"},"#",B.index),a.createElement("span",{className:"handle"},"\u2630")),a.createElement("p",null,B.desc))}))},t.next=3,Promise.resolve().then(e.t.bind(e,67294,19));case 3:return a=t.sent,t.next=6,e.e(643).then(e.bind(e,66643));case 6:return d=t.sent,o=d.default,t.next=10,Promise.resolve().then(e.bind(e,20408));case 10:return u=t.sent,_=u.getPageData,t.t0=T(),t.next=15,Promise.resolve().then(e.bind(e,58940));case 15:return t.t1=t.sent,(0,t.t0)(t.t1),t.abrupt("return",{default:r});case 18:case"end":return t.stop()}},c)})))),asset:{type:"BLOCK",id:"docs-demo-scrollto-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../public/sentence.ts":{type:"FILE",value:e(50850).Z},"../global.less":{type:"FILE",value:e(34596).Z}},entry:"index.jsx"},routeId:"docs/demo/scrollto",context:{"../public/sentence.ts":b,"../global.less":h,react:l||(l=e.t(m,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":h},renderOpts:{compile:function(){var c=f()(s()().mark(function d(){var o,u=arguments;return s()().wrap(function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.e(250).then(e.bind(e,90250));case 2:return r.abrupt("return",(o=r.sent).default.apply(o,u));case 3:case"end":return r.stop()}},d)}));function a(){return c.apply(this,arguments)}return a}()}}}},75910:function(p,n,e){var l;e.r(n),e.d(n,{demos:function(){return y}});var v=e(15009),s=e.n(v),x=e(5574),D=e.n(x),P=e(49677),T=e.n(P),O=e(99289),f=e.n(O),m=e(67294),b=e(58940),h=e(20408),y={"docs-demo-table-demo-0":{component:m.memo(m.lazy(f()(s()().mark(function c(){var a,d,o,u,_,r,A;return s()().wrap(function(I){for(;;)switch(I.prev=I.next){case 0:return A=function(){var i=a.useState(_(1e3,0)),M=D()(i,2),R=M[0],L=M[1],E=function(C){L(function(){return C.list})};return a.createElement(o,{dataKey:"id",dataSource:R,onDrop:E,handle:".handle",tableMode:!0,header:r(),chosenClass:"chosen",className:"virtual-table"},function(g,C,S){return a.createElement("tr",null,a.createElement("td",null,a.createElement("span",{className:"index"},"#",g.index),a.createElement("span",{className:"handle"},"\u2630")),a.createElement("td",null,g.name),a.createElement("td",null,g.desc))})},I.next=3,Promise.resolve().then(e.t.bind(e,67294,19));case 3:return a=I.sent,I.next=6,e.e(643).then(e.bind(e,66643));case 6:return d=I.sent,o=d.default,I.next=10,Promise.resolve().then(e.bind(e,20408));case 10:return u=I.sent,_=u.getPageData,I.t0=T(),I.next=15,Promise.resolve().then(e.bind(e,58940));case 15:return I.t1=I.sent,(0,I.t0)(I.t1),r=function(){return a.createElement("thead",{style:{position:"sticky",top:0,zIndex:1,backgroundColor:"grey"}},a.createElement("tr",null,a.createElement("th",{style:{width:"15%"}},"index"),a.createElement("th",{style:{width:"25%"}},"name"),a.createElement("th",{style:{width:"60%"}},"content")))},I.abrupt("return",{default:A});case 19:case"end":return I.stop()}},c)})))),asset:{type:"BLOCK",id:"docs-demo-table-demo-0",refAtomIds:[],dependencies:{"index.jsx":{type:"FILE",value:`import * as React from 'react';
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

export default Virtual;`},react:{type:"NPM",value:"18.3.1"},"../global.less":{type:"FILE",value:e(34596).Z},"../public/sentence.ts":{type:"FILE",value:e(50850).Z}},entry:"index.jsx"},routeId:"docs/demo/table",context:{"../global.less":b,"../public/sentence.ts":h,react:l||(l=e.t(m,2)),"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/global.less":b,"/home/runner/work/react-virtual-sortable/react-virtual-sortable/dumi/docs/public/sentence.ts":h},renderOpts:{compile:function(){var c=f()(s()().mark(function d(){var o,u=arguments;return s()().wrap(function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.e(250).then(e.bind(e,90250));case 2:return r.abrupt("return",(o=r.sent).default.apply(o,u));case 3:case"end":return r.stop()}},d)}));function a(){return c.apply(this,arguments)}return a}()}}}},39548:function(p,n,e){e.r(n),e.d(n,{demos:function(){return v}});var l=e(67294),v={}},88698:function(p,n,e){e.r(n),e.d(n,{demos:function(){return v}});var l=e(67294),v={}},49014:function(p,n,e){e.r(n),e.d(n,{demos:function(){return v}});var l=e(67294),v={}},78163:function(p,n,e){e.r(n),e.d(n,{demos:function(){return v}});var l=e(67294),v={}},85316:function(p,n,e){e.r(n),e.d(n,{demos:function(){return v}});var l=e(67294),v={}},20408:function(p,n,e){e.r(n),e.d(n,{getPageData:function(){return s}});var l=e(15623),v=e.n(l);function s(m,b){for(var h=[],y=0;y<m;y++){var c=b+y;h.push({index:c,name:v().Random.name(),id:D(c),desc:x()})}return h}function x(){for(var m=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,h=f[v().Random.pick([0,1,2])],y=[],c=v().Random.integer(m,b);c--;)y.push(v().Random.pick(h));return y.join(". ")+"."}function D(m){return"".concat(m,"$").concat(Math.random().toString(16).substr(9))}var P=["I messed up tonight I lost another fight","I still mess up but I'll just start again","I keep falling down I keep on hitting the ground","I always get up now to see what's next","Birds don't just fly they fall down and get up","Nobody learns without getting it won","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","Look at how far you've come you filled your heart with love","Baby you've done enough that cut your breath","Don't beat yourself up don't need to run so fast","Sometimes we come last but we did our best","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","I won't give up no I won't give in","Till I reach the end and then I'll start again","No I won't leave I wanna try everything","I wanna try even though I could fail","I'll keep on making those new mistakes","I'll keep on making them every day","Those new mistakes"],T=["I will run I will climb I will soar","I'm undefeated","Jumping out of my skin pull the chord","Yeah I believe it","The past is everything we were don't make us who we are","So I'll dream until I make it real and all I see is stars","It's not until you fall that you fly","When your dreams come alive you're unstoppable","Take a shot chase the sun find the beautiful","We will glow in the dark turning dust to gold","And we'll dream it possible","And we'll dream it possible","I will chase I will reach I will fly","Until I'm breaking until I'm breaking","Out of my cage like a bird in the night","I know I'm changing I know I'm changing","In into something big better than before","And if it takes takes a thousand lives","Then it's worth fighting for","It's not until you fall that you fly","When your dreams come alive you're unstoppable","Take a shot chase the sun find the beautiful","We will glow in the dark turning dust to gold","And we'll dream it possible","It possible","From the bottom to the top","We're sparking wild fire's","Never quit and never stop","The rest of our lives","From the bottom to the top","We're sparking wild fire's","Never quit and never stop","It's not until you fall that you fly","When your dreams come alive you're unstoppable","Take a shot chase the sun find the beautiful","We will glow in the dark turning dust to gold","And we'll dream it possible","And we'll dream it possible"],O=["I can almost see it","That dream I'm dreamin' but","There's a voice inside my head saying","You'll never reach it","Every step I'm taking","Every move I make feels","Lost with no direction","My faith is shakin","But I I gotta keep tryin","Gotta keep my head held high","There's always gonna be another mountain","I'm always gonna wanna make it move","Always gonna be an uphill battle","Sometimes I'm gonna have to lose","Ain't about how fast I get there","Ain't about what's waitin on the other side","It's the climb","The struggles I'm facing","The chances I'm taking","Sometimes might knock me down but","No I'm not breaking","I may not know it","But these are the moments that","I'm gonna remember most yeah","Just gotta keep going","And I I gotta be strong","Just keep pushing on 'cause","There's always gonna be another mountain","I'm always gonna wanna make it move","Always gonna be an uphill battle","But Sometimes I'm gonna have to lose","Ain't about how fast I get there","Ain't about what's waitin on the other side","It's the climb","Yeah-yeah","There's always gonna be another mountain","I'm always gonna wanna make it move","Always gonna be an uphill battle","Sometimes you're gonna have to lose","Ain't about how fast I get there","Ain't about what's waitin on the other side","It's the climb","Yeah-yeah-yea","Keep on moving","Keep climbing","Keep the faith","Baby It's all about","It's all about the climb","Keep your faith","Whoa O Whoa"],f=[P,T,O]},58940:function(p,n,e){e.r(n)},66363:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},7062:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},16702:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},15435:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},22385:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},12224:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},91001:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},4991:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[{value:"onTop",paraId:0},{value:"scrolled to the top of list",paraId:1,tocIndex:0},{value:"onBottom",paraId:0},{value:"scrolled to the bottom of list",paraId:2,tocIndex:1},{value:"onScroll",paraId:0},{value:"scroll event",paraId:3,tocIndex:2},{value:`const {
  top,
  bottom,
  offset,
  direction,
} = scrollEvent
`,paraId:4,tocIndex:2},{value:"onDrag",paraId:0},{value:"drag is started",paraId:5,tocIndex:3},{value:`const {
  item,
  key,
  index,
  event,
} = dragEvent
`,paraId:6,tocIndex:3},{value:"onDrop",paraId:0},{value:"drag is completed",paraId:7,tocIndex:4},{value:`const {
  key,
  item,
  list,
  event,
  changed,
  oldList,
  oldIndex,
  newIndex,
} = dropEvent
`,paraId:8,tocIndex:4}]},15207:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[{value:`$ npm i react-virtual-sortable
`,paraId:0},{value:`$ yarn add react-virtual-sortable
`,paraId:1},{value:`import VirtualList from 'react-virtual-sortable';

function Virtual() {

  const [list, setList] = useState([{id: '1', text: 'a'}, {id: '2', text: 'b'}, ...]);

  const onDrop = (event) => {
    // dnd complete
    setList(() => event.list);
  }

  // use style and className as jsx used
  return (
    <VirtualList
      dataKey="id"
      dataSource={ list }
      handle=".handle"
      onDrop={ onDrop }
      style={{ height: '500px' }}
    >
      {
        (item, index, key) => {
          return (
            <div>
              <span className=".handle">{ index }</span>
              { item.text }
            </div>
          )
        }
      }
    </VirtualList>
  )
}
`,paraId:2,tocIndex:1}]},85939:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[{value:"getSize(key)",paraId:0},{value:"Get the size of the current item by unique key value",paraId:1,tocIndex:0},{value:"getOffset()",paraId:0},{value:"Get the current scroll offset",paraId:2,tocIndex:1},{value:"getClientSize()",paraId:0},{value:"Get wrapper element client viewport size (width or height)",paraId:3,tocIndex:2},{value:"getScrollSize()",paraId:0},{value:"Get all scroll size (scrollHeight or scrollWidth)",paraId:4,tocIndex:3},{value:"scrollToTop()",paraId:0},{value:"Scroll to top of list",paraId:5,tocIndex:4},{value:"scrollToBottom()",paraId:0},{value:"Scroll to bottom of list",paraId:6,tocIndex:5},{value:"scrollToKey(key, align?: 'top' | 'bottom' | 'auto')",paraId:0},{value:"Scroll to the specified ",paraId:7,tocIndex:6},{value:"data-key",paraId:7,tocIndex:6},{value:" position",paraId:7,tocIndex:6},{value:"scrollToIndex(index: number, align?: 'top' | 'bottom' | 'auto')",paraId:0},{value:"Scroll to the specified ",paraId:8,tocIndex:7},{value:"index",paraId:8,tocIndex:7},{value:" position",paraId:8,tocIndex:7},{value:"scrollToOffset(offset: number)",paraId:0},{value:"Scroll to the specified offset",paraId:9,tocIndex:8}]},63427:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[{value:"dataSource",paraId:0},{value:"Type",paraId:1,tocIndex:0},{value:"Default",paraId:1,tocIndex:0},{value:"Required",paraId:1,tocIndex:0},{value:"Array",paraId:1,tocIndex:0},{value:"[]",paraId:1,tocIndex:0},{value:"true",paraId:1,tocIndex:0},{value:"The data that needs to be rendered",paraId:2,tocIndex:0},{value:"dataKey",paraId:0},{value:"Type",paraId:3,tocIndex:1},{value:"Default",paraId:3,tocIndex:1},{value:"Required",paraId:3,tocIndex:1},{value:"String",paraId:3,tocIndex:1},{value:" / ",paraId:3,tocIndex:1},{value:"Function",paraId:3,tocIndex:1},{value:"-",paraId:3,tocIndex:1},{value:"true",paraId:3,tocIndex:1},{value:"The unique identifier of each piece of data",paraId:4,tocIndex:1},{value:`// String
dataKey: 'id' // 'a.b.c'

// Function
dataKey: (item) => item.id
`,paraId:5,tocIndex:1},{value:"keeps",paraId:0},{value:"Type",paraId:6,tocIndex:2},{value:"Default",paraId:6,tocIndex:2},{value:"Number",paraId:6,tocIndex:2},{value:"30",paraId:6,tocIndex:2},{value:"The number of lines rendered by the virtual scroll",paraId:7,tocIndex:2},{value:"size",paraId:0},{value:"Type",paraId:8,tocIndex:3},{value:"Default",paraId:8,tocIndex:3},{value:"Number",paraId:8,tocIndex:3},{value:"0",paraId:8,tocIndex:3},{value:"The estimated height of each piece of data, you can choose to pass it or not, it will be automatically calculated",paraId:9,tocIndex:3},{value:"buffer",paraId:0},{value:"Type",paraId:10,tocIndex:4},{value:"Default",paraId:10,tocIndex:4},{value:"Number",paraId:10,tocIndex:4},{value:"Math.round(keeps / 3)",paraId:10,tocIndex:4},{value:"Buffer size to detect range change",paraId:11,tocIndex:4},{value:"If a rendering anomaly occurs, for example: ",paraId:12,tocIndex:4},{value:"this issue",paraId:12,tocIndex:4},{value:", you can reduce the value or set it to 0.",paraId:12,tocIndex:4},{value:"handle",paraId:0},{value:"Type",paraId:13,tocIndex:5},{value:"Default",paraId:13,tocIndex:5},{value:"String",paraId:13,tocIndex:5},{value:"-",paraId:13,tocIndex:5},{value:"Drag handle selector within list items",paraId:14,tocIndex:5},{value:"group",paraId:0},{value:"Type",paraId:15,tocIndex:6},{value:"Default",paraId:15,tocIndex:6},{value:"Object/String",paraId:15,tocIndex:6},{value:"-",paraId:15,tocIndex:6},{value:`string: 'name'
object: {
  name: 'group',
  put: true | false,
  pull: true | false | 'clone',
  revertDrag: true | false
}
`,paraId:16,tocIndex:6},{value:"tableMode",paraId:0},{value:"Type",paraId:17,tocIndex:7},{value:"Default",paraId:17,tocIndex:7},{value:"Boolean",paraId:17,tocIndex:7},{value:"false",paraId:17,tocIndex:7},{value:"Display with table",paraId:18,tocIndex:7},{value:"keepOffset",paraId:0},{value:"Type",paraId:19,tocIndex:8},{value:"Default",paraId:19,tocIndex:8},{value:"Boolean",paraId:19,tocIndex:8},{value:"false",paraId:19,tocIndex:8},{value:"When scrolling up to load data, keep the same offset as the previous scroll",paraId:20,tocIndex:8},{value:"direction",paraId:0},{value:"Type",paraId:21,tocIndex:9},{value:"Default",paraId:21,tocIndex:9},{value:"vertical | horizontal",paraId:21,tocIndex:9},{value:"vertical",paraId:21,tocIndex:9},{value:"Virtual list scroll direction",paraId:22,tocIndex:9},{value:"scroller",paraId:0},{value:"Type",paraId:23,tocIndex:10},{value:"Default",paraId:23,tocIndex:10},{value:"Document | HTMLElement",paraId:23,tocIndex:10},{value:"Virtual list wrap",paraId:23,tocIndex:10},{value:"Virtual list scrolling element",paraId:24,tocIndex:10},{value:"lockAxis",paraId:0},{value:"Type",paraId:25,tocIndex:11},{value:"Default",paraId:25,tocIndex:11},{value:"x | y",paraId:25,tocIndex:11},{value:"-",paraId:25,tocIndex:11},{value:"Axis on which dragging will be locked",paraId:26,tocIndex:11},{value:"debounceTime",paraId:0},{value:"Type",paraId:27,tocIndex:12},{value:"Default",paraId:27,tocIndex:12},{value:"Number",paraId:27,tocIndex:12},{value:"0",paraId:27,tocIndex:12},{value:"debounce time on scroll",paraId:28,tocIndex:12},{value:"throttleTime",paraId:0},{value:"Type",paraId:29,tocIndex:13},{value:"Default",paraId:29,tocIndex:13},{value:"Number",paraId:29,tocIndex:13},{value:"0",paraId:29,tocIndex:13},{value:"throttle time on scroll",paraId:30,tocIndex:13},{value:"sortable",paraId:0},{value:"Type",paraId:31,tocIndex:14},{value:"Default",paraId:31,tocIndex:14},{value:"Boolean",paraId:31,tocIndex:14},{value:"true",paraId:31,tocIndex:14},{value:"Whether the current list can be sorted by dragging",paraId:32,tocIndex:14},{value:"disabled",paraId:0},{value:"Type",paraId:33,tocIndex:15},{value:"Default",paraId:33,tocIndex:15},{value:"Boolean",paraId:33,tocIndex:15},{value:"false",paraId:33,tocIndex:15},{value:"Disables the sortable if set to true",paraId:34,tocIndex:15},{value:"draggable",paraId:0},{value:"Type",paraId:35,tocIndex:16},{value:"Default",paraId:35,tocIndex:16},{value:"String",paraId:35,tocIndex:16},{value:'[role="item"]',paraId:35,tocIndex:16},{value:"Specifies which items inside the element should be draggable",paraId:36,tocIndex:16},{value:"animation",paraId:0},{value:"Type",paraId:37,tocIndex:17},{value:"Default",paraId:37,tocIndex:17},{value:"Number",paraId:37,tocIndex:17},{value:"150",paraId:37,tocIndex:17},{value:"Animation speed moving items when sorting",paraId:38,tocIndex:17},{value:"autoScroll",paraId:0},{value:"Type",paraId:39,tocIndex:18},{value:"Default",paraId:39,tocIndex:18},{value:"Boolean",paraId:39,tocIndex:18},{value:"true",paraId:39,tocIndex:18},{value:"Automatic scrolling when moving to the edge of the container",paraId:40,tocIndex:18},{value:"scrollSpeed",paraId:0},{value:"Type",paraId:41,tocIndex:19},{value:"Default",paraId:41,tocIndex:19},{value:"Object",paraId:41,tocIndex:19},{value:"{ x: 10, y: 10 }",paraId:41,tocIndex:19},{value:"Vertical&Horizontal scrolling speed (px)",paraId:42,tocIndex:19},{value:"scrollThreshold",paraId:0},{value:"Type",paraId:43,tocIndex:20},{value:"Default",paraId:43,tocIndex:20},{value:"Number",paraId:43,tocIndex:20},{value:"55",paraId:43,tocIndex:20},{value:"Threshold to trigger autoscroll",paraId:44,tocIndex:20},{value:"delay",paraId:0},{value:"Type",paraId:45,tocIndex:21},{value:"Default",paraId:45,tocIndex:21},{value:"Number",paraId:45,tocIndex:21},{value:"0",paraId:45,tocIndex:21},{value:"Time in milliseconds to define when the sorting should start",paraId:46,tocIndex:21},{value:"delayOnTouchOnly",paraId:0},{value:"Type",paraId:47,tocIndex:22},{value:"Default",paraId:47,tocIndex:22},{value:"Boolean",paraId:47,tocIndex:22},{value:"false",paraId:47,tocIndex:22},{value:"Only delay on press if user is using touch",paraId:48,tocIndex:22},{value:"appendToBody",paraId:0},{value:"Type",paraId:49,tocIndex:23},{value:"Default",paraId:49,tocIndex:23},{value:"Boolean",paraId:49,tocIndex:23},{value:"false",paraId:49,tocIndex:23},{value:"Appends the ghost element into the document's body",paraId:50,tocIndex:23},{value:"dropOnAnimationEnd",paraId:0},{value:"Type",paraId:51,tocIndex:24},{value:"Default",paraId:51,tocIndex:24},{value:"Boolean",paraId:51,tocIndex:24},{value:"true",paraId:51,tocIndex:24},{value:"Whether to trigger the drop event when the animation ends",paraId:52,tocIndex:24},{value:"rootTag",paraId:0},{value:"Type",paraId:53,tocIndex:25},{value:"Default",paraId:53,tocIndex:25},{value:"String",paraId:53,tocIndex:25},{value:"div",paraId:53,tocIndex:25},{value:"Label type for root element",paraId:54,tocIndex:25},{value:"wrapTag",paraId:0},{value:"Type",paraId:55,tocIndex:26},{value:"Default",paraId:55,tocIndex:26},{value:"String",paraId:55,tocIndex:26},{value:"div",paraId:55,tocIndex:26},{value:"Label type for wrap element",paraId:56,tocIndex:26},{value:"wrapClass",paraId:0},{value:"Type",paraId:57,tocIndex:27},{value:"Default",paraId:57,tocIndex:27},{value:"String",paraId:57,tocIndex:27},{value:"-",paraId:57,tocIndex:27},{value:"List wrapper element class",paraId:58,tocIndex:27},{value:"wrapStyle",paraId:0},{value:"Type",paraId:59,tocIndex:28},{value:"Default",paraId:59,tocIndex:28},{value:"Object",paraId:59,tocIndex:28},{value:"{}",paraId:59,tocIndex:28},{value:"List wrapper element style",paraId:60,tocIndex:28},{value:"ghostClass",paraId:0},{value:"Type",paraId:61,tocIndex:29},{value:"Default",paraId:61,tocIndex:29},{value:"String",paraId:61,tocIndex:29},{value:"-",paraId:61,tocIndex:29},{value:"The class of the mask element when dragging",paraId:62,tocIndex:29},{value:"ghostStyle",paraId:0},{value:"Type",paraId:63,tocIndex:30},{value:"Default",paraId:63,tocIndex:30},{value:"Object",paraId:63,tocIndex:30},{value:"{}",paraId:63,tocIndex:30},{value:"The style of the mask element when dragging",paraId:64,tocIndex:30},{value:"chosenClass",paraId:0},{value:"Type",paraId:65,tocIndex:31},{value:"Default",paraId:65,tocIndex:31},{value:"String",paraId:65,tocIndex:31},{value:"-",paraId:65,tocIndex:31},{value:"Class name for the chosen item",paraId:66,tocIndex:31},{value:"placeholderClass",paraId:0},{value:"Type",paraId:67,tocIndex:32},{value:"Default",paraId:67,tocIndex:32},{value:"String",paraId:67,tocIndex:32},{value:"-",paraId:67,tocIndex:32},{value:"Class name for the drop placeholder",paraId:68,tocIndex:32}]},4516:function(p,n,e){e.r(n),e.d(n,{texts:function(){return l}});const l=[]},34596:function(p,n){n.Z=`html {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial,
    sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
}

tr {
  border-top: 1px solid #e2e2e3;
  transition: background-color .5s;
}

th {
  text-align: left;
  font-size: 14px;
  font-weight: 600;
}

th,
td {
  border: 1px solid #e2e2e3;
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
  box-shadow: 0px 2px 10px -5px #57bbb4;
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
  box-shadow: 0px 0px 0px 2px #306aa4;
}

.loading {
  position: relative;
  width: 30px;
  height: 30px;
  border: 2px solid #000;
  border-top-color: rgba(0, 0, 0, 0.2);
  border-right-color: rgba(0, 0, 0, 0.2);
  border-bottom-color: rgba(0, 0, 0, 0.2);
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
`},50850:function(p,n){n.Z=`import Mock from 'mockjs';

export function getPageData(count, currentLength) {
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

function getSentences(min = 1, max = 6) {
  const sentences = sentenceArray[Mock.Random.pick([0, 1, 2])];
  const results = [];

  let counts = Mock.Random.integer(min, max);
  while (counts--) {
    results.push(Mock.Random.pick(sentences));
  }
  return results.join('. ') + '.';
}

function getUniqueId(prefix) {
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
`}}]);
