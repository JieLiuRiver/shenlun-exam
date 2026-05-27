import HeaderInfo from './HeaderInfo'
import Instructions from './Instructions'
import GridAnswerArea from './GridAnswerArea'
import Footer from './Footer'
import './HeaderInfo.css'
import './Instructions.css'
import './Footer.css'
import './ExamSheet.css'

function ExamSheet() {
  return (
    <div className="exam-sheet">
      {/* ========== 第一页：第一题 + 第二题 ========== */}
      <div className="exam-sheet-inner exam-page">
        <HeaderInfo />
        <Instructions />

        <GridAnswerArea
          questionNumber={1}
          title="概括归纳题 — 根据给定材料，概括主要内容"
          rows={12}
          cols={25}
        />

        <div className="question-divider" />

        <GridAnswerArea
          questionNumber={2}
          title="综合分析题 — 分析问题原因，提出对策建议"
          rows={20}
          cols={25}
        />

        <Footer />
      </div>

      {/* ========== 第二页：第三题（大作文） ========== */}
      <div className="exam-sheet-inner exam-page exam-page-2">
        <div className="page-2-header">
          <div className="exam-subject-secondary">广东省公务员录用考试 · 申论答题纸</div>
          <div className="header-fields-simple">
            <span>姓 名：____________</span>
            <span>准考证号：____________</span>
          </div>
        </div>

        <GridAnswerArea
          questionNumber={3}
          title="文章写作 — 根据给定材料，自选角度，自拟题目，写一篇文章"
          rows={40}
          cols={25}
        />

        <Footer />
      </div>
    </div>
  )
}

export default ExamSheet
