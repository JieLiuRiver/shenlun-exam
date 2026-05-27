import './Instructions.css'

function Instructions() {
  return (
    <div className="instructions">
      <div className="instructions-title">注 意 事 项</div>
      <ol className="instructions-list">
        <li>
          请在答题纸指定位置填写姓名、准考证号、报考职位等信息，并将准考证号条形码粘贴在答题纸指定位置。
        </li>
        <li>
          请用黑色字迹的签字笔或钢笔在答题纸指定区域内作答，超出指定区域的答案无效。
        </li>
        <li>
          答题时，请将答案写在方格内，字迹工整、卷面整洁，
          每个方格只填写一个汉字，标点符号单独占用一个方格。
        </li>
        <li>
          严禁在答题纸上的任何位置做任何与答题无关的标记。
        </li>
        <li>
          请保持答题纸清洁、完整，不得折叠、污损。
        </li>
      </ol>
    </div>
  )
}

export default Instructions
