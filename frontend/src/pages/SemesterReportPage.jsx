import { Search } from "lucide-react";
import { useState } from "react";
import { api } from "../api/client";
import Notice from "../components/Notice";

export default function SemesterReportPage() {
  const [studentNo, setStudentNo] = useState("20240001");
  const [report, setReport] = useState(null);
  const [notice, setNotice] = useState(null);

  const search = async (event) => {
    event.preventDefault();
    try {
      setReport(await api.getSemesterReport(studentNo));
      setNotice(null);
    } catch (error) {
      setReport(null);
      setNotice({ type: "error", message: error.message });
    }
  };

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1>学期结算报告</h1>
          <p>按学号查看课程通过率、平均绩点和学分完成情况。</p>
        </div>
        <form className="search-bar" onSubmit={search}>
          <input value={studentNo} onChange={(event) => setStudentNo(event.target.value)} placeholder="输入学号" />
          <button type="submit">
            <Search size={18} />
            查询
          </button>
        </form>
      </header>

      <Notice notice={notice} />

      {report && (
        <>
          <div className="metric-grid report-overview">
            <div className="metric">
              <span>学生</span>
              <strong>{report.student.name}</strong>
            </div>
            <div className="metric">
              <span>累计 GPA</span>
              <strong>{report.overall.cumulativeGpa}</strong>
            </div>
            <div className="metric">
              <span>总通过率</span>
              <strong>{report.overall.overallPassRate}%</strong>
            </div>
            <div className="metric">
              <span>学分完成率</span>
              <strong>{report.overall.creditCompletionRate}%</strong>
            </div>
            <div className="metric">
              <span>已获学分</span>
              <strong>{report.overall.passedCredit} / {report.overall.totalCredit}</strong>
            </div>
          </div>

          {report.semesters.map((sem) => (
            <div className="panel semester-panel" key={sem.semester}>
              <div className="panel-head">
                <h2>{sem.semester}</h2>
              </div>

              <div className="metric-grid semester-metrics">
                <div className="metric">
                  <span>课程数</span>
                  <strong>{sem.courseCount}</strong>
                </div>
                <div className="metric">
                  <span>通过率</span>
                  <strong>{sem.passRate}%</strong>
                </div>
                <div className="metric">
                  <span>平均绩点</span>
                  <strong>{sem.gpa}</strong>
                </div>
                <div className="metric">
                  <span>平均分</span>
                  <strong>{sem.averageScore}</strong>
                </div>
                <div className="metric">
                  <span>学分</span>
                  <strong>{sem.passedCredit} / {sem.totalCredit}</strong>
                </div>
              </div>

              <div className="semester-courses">
                {sem.passedCourses.length > 0 && (
                  <div className="course-group">
                    <h3 className="course-group-title passed">通过课程 ({sem.passedCourses.length})</h3>
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>课程代码</th>
                            <th>课程名称</th>
                            <th>学分</th>
                            <th>成绩</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sem.passedCourses.map((course) => (
                            <tr key={course.courseCode}>
                              <td>{course.courseCode}</td>
                              <td>{course.courseName}</td>
                              <td>{course.credit}</td>
                              <td className="score-pass">{course.score}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {sem.failedCourses.length > 0 && (
                  <div className="course-group">
                    <h3 className="course-group-title failed">未通过课程 ({sem.failedCourses.length})</h3>
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>课程代码</th>
                            <th>课程名称</th>
                            <th>学分</th>
                            <th>成绩</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sem.failedCourses.map((course) => (
                            <tr key={course.courseCode}>
                              <td>{course.courseCode}</td>
                              <td>{course.courseName}</td>
                              <td>{course.credit}</td>
                              <td className="score-fail">{course.score}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {sem.courseCount === 0 && (
                  <p className="empty">该学期暂无成绩记录</p>
                )}
              </div>
            </div>
          ))}
        </>
      )}
    </section>
  );
}
