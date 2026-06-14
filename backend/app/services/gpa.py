def score_to_point(score):
    score = float(score)
    if score >= 90:
        return 4.0
    if score >= 85:
        return 3.7
    if score >= 82:
        return 3.3
    if score >= 78:
        return 3.0
    if score >= 75:
        return 2.7
    if score >= 72:
        return 2.3
    if score >= 68:
        return 2.0
    if score >= 64:
        return 1.5
    if score >= 60:
        return 1.0
    return 0.0


def score_to_letter(score):
    score = float(score)
    if score >= 90:
        return "A"
    if score >= 85:
        return "A-"
    if score >= 82:
        return "B+"
    if score >= 78:
        return "B"
    if score >= 75:
        return "B-"
    if score >= 72:
        return "C+"
    if score >= 68:
        return "C"
    if score >= 64:
        return "C-"
    if score >= 60:
        return "D"
    return "F"


def calculate_summary(grades):
    total_credit = sum(grade.credit for grade in grades)
    weighted_points = sum(grade.credit * score_to_point(grade.score) for grade in grades)
    passed_credit = sum(grade.credit for grade in grades if grade.score >= 60)
    return {
        "courseCount": len(grades),
        "totalCredit": round(total_credit, 2),
        "passedCredit": round(passed_credit, 2),
        "gpa": round(weighted_points / total_credit, 2) if total_credit else 0,
        "averageScore": round(sum(grade.score for grade in grades) / len(grades), 2) if grades else 0,
    }


def calculate_semester_report(student, grades, semesters):
    from itertools import groupby

    sorted_grades = sorted(grades, key=lambda g: g.semester)
    semester_groups = {sem: list(grps) for sem, grps in groupby(sorted_grades, key=lambda g: g.semester)}

    semester_details = []
    for sem in semesters:
        sem_grades = semester_groups.get(sem, [])
        total_credit = sum(g.credit for g in sem_grades)
        passed_credit = sum(g.credit for g in sem_grades if g.score >= 60)
        weighted_points = sum(g.credit * score_to_point(g.score) for g in sem_grades)
        passed_courses = [g for g in sem_grades if g.score >= 60]
        failed_courses = [g for g in sem_grades if g.score < 60]
        semester_details.append({
            "semester": sem,
            "courseCount": len(sem_grades),
            "totalCredit": round(total_credit, 2),
            "passedCredit": round(passed_credit, 2),
            "gpa": round(weighted_points / total_credit, 2) if total_credit else 0,
            "averageScore": round(sum(g.score for g in sem_grades) / len(sem_grades), 2) if sem_grades else 0,
            "passRate": round(len(passed_courses) / len(sem_grades) * 100, 1) if sem_grades else 0,
            "passedCourses": [{"courseCode": g.course_code, "courseName": g.course_name, "credit": g.credit, "score": g.score} for g in passed_courses],
            "failedCourses": [{"courseCode": g.course_code, "courseName": g.course_name, "credit": g.credit, "score": g.score} for g in failed_courses],
        })

    all_total_credit = sum(g.credit for g in grades)
    all_passed_credit = sum(g.credit for g in grades if g.score >= 60)
    all_weighted_points = sum(g.credit * score_to_point(g.score) for g in grades)

    overall = {
        "totalSemesters": len(semesters),
        "totalCourses": len(grades),
        "totalCredit": round(all_total_credit, 2),
        "passedCredit": round(all_passed_credit, 2),
        "creditCompletionRate": round(all_passed_credit / all_total_credit * 100, 1) if all_total_credit else 0,
        "cumulativeGpa": round(all_weighted_points / all_total_credit, 2) if all_total_credit else 0,
        "averageScore": round(sum(g.score for g in grades) / len(grades), 2) if grades else 0,
        "overallPassRate": round(len([g for g in grades if g.score >= 60]) / len(grades) * 100, 1) if grades else 0,
    }

    return {
        "student": student.to_dict(),
        "overall": overall,
        "semesters": semester_details,
    }
