import React from "react";

const ProductCard = ({ name, price }) => {
  return (
    <>
      <DiscountBage />
      {/* 이렇게 당겨쓸수도 있음. */}
      <h3>{name}</h3>
      <p>{price}원</p>
    </>
  );
};

export default ProductCard;

export const DiscountBage = () => {
  return <h3>오늘만 특가!!!</h3>;
};
// 리액트는 상태가 바뀌면 스스로 새로고침합니다.(자동으로)
// state(상태)가 바뀌면 브라우저를 새로고침한다.(새롭게 그린다.)
// 상태란 컴포넌트 내부에서 변경될 수 있는 값
// let (변경될수있다고하니까 let)
// 카운터 앱
// useState 기능으로 인해 저 위에 것들이 성립한다.
