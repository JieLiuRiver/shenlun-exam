import './HeaderInfo.css'

function HeaderInfo() {
  return (
    <div className="header-info">
      <div className="header-top">
        <div className="exam-title">广东省公务员录用考试</div>
        <div className="exam-subject">申 论 答 题 纸</div>
      </div>

      <div className="header-fields">
        <div className="field-row">
          <div className="field">
            <span className="field-label">姓 名：</span>
            <span className="field-value name-field" />
          </div>
          <div className="field">
            <span className="field-label">座 号：</span>
            <span className="field-value seat-field">
              <span className="seat-digit" />
              <span className="seat-digit" />
            </span>
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <span className="field-label">准考证号：</span>
            <span className="field-value exam-id-field">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className="id-digit" />
              ))}
            </span>
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <span className="field-label">报考职位：</span>
            <span className="field-value position-field" />
          </div>
        </div>
      </div>

      <div className="header-divider" />
    </div>
  )
}

export default HeaderInfo
