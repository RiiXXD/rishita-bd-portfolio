import React from 'react';
export default function Spark({ className = '', style = {} }) {
  return (
    <span className={'spark ' + className} style={style} aria-hidden="true">
      Ʀ
    </span>
  );
}
