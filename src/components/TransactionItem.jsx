import { useNavigate } from "react-router-dom";
import "./TransactionItem.css";
import { useContext } from "react";
import { AccountDispatchContext } from "../App";

export default function TransactionItem(item) {
  const { id, name, amount, type, category, date } = item;
  const { onDelete } = useContext(AccountDispatchContext);
  const nav = useNavigate();
  const onClickBtn = () => {
    nav(`/editT/${id}`);
  };
  const onClickDelete = () => {
    alert("정말 삭제하시겠습니까 ?");
    onDelete(id);
  };
  return (
    <div className="TransactionItem">
      <div className="category">{category}</div>
      <div className="name">{name}</div>
      <div
        className={`amount ${
          type === "income" ? "amount_income" : "amount_expense"
        }`}
      >
        {type === "income" ? "+" : "-"}
        &nbsp;
        {Number(amount).toLocaleString("ko-KR")}원
      </div>
      <div className="date">{new Date(date).toLocaleDateString()}</div>
      <div className="button_container">
        <div className="edit_button" onClick={onClickBtn}>
          수정
        </div>
        <div className="delete_button" onClick={onClickDelete}>
          삭제
        </div>
      </div>
    </div>
  );
}
