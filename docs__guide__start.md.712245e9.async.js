"use strict";(self.webpackChunkreact_virtual_sortable=self.webpackChunkreact_virtual_sortable||[]).push([[163],{70304:(function(l,t,e){e.r(t);var r=e(55804),m=e(33405),s=e(72700),c=e(84359),h=e(16096),a=e(77658),v=e(75968),x=e(83728),i=e(49547),d=e(20352),o=e(96540),n=e(16259),_=e(74848);function u(){return(0,_.jsx)(i.LO,{children:(0,_.jsx)(o.Suspense,{fallback:(0,_.jsx)(d.A,{}),children:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("div",{className:"markdown",children:[(0,_.jsxs)("h1",{id:"start",children:[(0,_.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#start",children:(0,_.jsx)("span",{className:"icon icon-link"})}),"Start"]}),(0,_.jsxs)("h2",{id:"install",children:[(0,_.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#install",children:(0,_.jsx)("span",{className:"icon icon-link"})}),"Install"]})]}),(0,_.jsxs)(s.A,{children:[(0,_.jsx)(a.A,{title:"npm",lang:"sh",children:n.texts[0].value}),(0,_.jsx)(a.A,{title:"yarn",lang:"sh",children:n.texts[1].value})]}),(0,_.jsxs)("div",{className:"markdown",children:[(0,_.jsxs)("h2",{id:"simple-usage",children:[(0,_.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#simple-usage",children:(0,_.jsx)("span",{className:"icon icon-link"})}),"Simple Usage"]}),(0,_.jsx)(a.A,{lang:"tsx",children:n.texts[2].value})]})]})})})}t.default=u}),16259:(function(l,t,e){e.r(t);const r=[{value:`$ npm i react-virtual-sortable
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
`,paraId:2,tocIndex:2}];e.d(t,["texts",0,r])})}]);
