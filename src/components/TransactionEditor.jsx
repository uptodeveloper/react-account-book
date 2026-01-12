import { useContext, useEffect, useState } from "react";
import "./TransactionEditor.css";
import { useNavigate } from "react-router-dom";
import { AccountDispatchContext } from "../App";

const categories = ["🍚 식비", "💧 구독", "🏠 생활", "🏢 급여", "💰 금융"];

export default function TransactionEditor({ type, initData }) {
  const { onCreate, onUpdate } = useContext(AccountDispatchContext);
  const nav = useNavigate();
  const [input, setInput] = useState({
    name: "",
    amount: "",
    type: "expense",
    category: categories[0],
    date: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    if (type === "EDIT" && initData) {
      setInput({
        ...initData,
        date: new Date(initData.date).toISOString().slice(0, 10),
      });
    }
  }, [type, initData]);

  const onChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const onClick = () => {
    if (!input.name.trim()) return alert("지출&수입 이름을 입력해주세요");

    if (!input.amount.trim()) return alert("금액을 입력해주세요");
    if (type === "CREATE") {
      onCreate({
        ...input,
        amount: Number(input.amount),
        date: new Date(input.date).getTime(),
      });
    }
    if (type === "EDIT") {
      onUpdate(
        initData.id,
        input.name,
        input.amount,
        input.type,
        input.category,
        input.date
      );
    }
    nav("/");
  };

  // console.log(input, "입력값 확인");
  return (
    <div className="TransactionEditor">
      <div>
        <div className="description">분류</div>
        <select name="type" value={input.type} onChange={onChange}>
          <option value="expense">지출</option>
          <option value="income">수입</option>
        </select>
      </div>
      <div>
        <div className="description">지출/수입 이름</div>
        <input
          name="name"
          value={input.name}
          onChange={onChange}
          type="text"
          id="name"
          placeholder="지출 & 수입 이름을 입력하세요 ..."
        />
      </div>
      <div>
        <div className="description">지출/수입 금액</div>
        <input
          value={input.amount}
          onChange={onChange}
          name="amount"
          type="number"
          id="amount"
          placeholder="금액을 입력하세요"
        />
      </div>
      <div>
        <div className="description">카테고리</div>
        <select name="category" value={input.category} onChange={onChange}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div>
        <div className="description">날짜</div>
        <input
          value={input.date}
          onChange={onChange}
          name="date"
          type="date"
          id="date"
        />
      </div>
      <div className="button_container">
        <button onClick={onClick} className="submit_button">
          저장
        </button>
        <button onClick={() => nav(-1)} className="cancel_button">
          취소
        </button>
      </div>
    </div>
  );
}
