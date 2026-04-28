import { formatBalance, getBalanceClass } from "../../lib/utils.js";

export function MemberItem({ member }) {
  return (
    <li className="member-item">
      <div className="member-info">
        <span className="member-name">{member.name}</span>
        <span className="member-email">{member.email}</span>
      </div>
      <span className={`member-balance ${getBalanceClass(member.balance)}`}>
        {formatBalance(member.balance)}
      </span>
    </li>
  );
}

