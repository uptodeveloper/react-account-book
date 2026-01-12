import { useContext } from "react";
import { useParams } from "react-router-dom";
import { AccountStateContext } from "../App";
import TransactionEditor from "../components/TransactionEditor";
import "./EditTransaction.css";

export default function EditTransaction() {
  const params = useParams();
  const { id } = params;

  const data = useContext(AccountStateContext);
  const currentData = data.find((d) => d.id === Number(id));

  return (
    <div className="NewTransaction">
      <header>
        <h1>기록 수정하기</h1>
      </header>
      <TransactionEditor type={"EDIT"} initData={currentData} />{" "}
    </div>
  );
}
