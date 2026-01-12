import { useContext } from "react";

import { AccountStateContext } from "../App";
import TransactionItem from "../components/TransactionItem";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Tohome() {
  const data = useContext(AccountStateContext);
  const sortedTransactions = data.sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });

  const nav = useNavigate();
  const onClickBtn = () => {
    nav("/newT");
  };
  return (
    <div className="Home">
      <header>
        <h1>한입 가계부</h1>
        <div onClick={onClickBtn} className="new_button">
          + 작성하기
        </div>
      </header>
      <main className="transaction_list">
        {sortedTransactions.map((item) => (
          <TransactionItem key={item.id} {...item} />
        ))}
      </main>
    </div>
  );
}
