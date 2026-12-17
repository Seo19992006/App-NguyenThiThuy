const class1 = [
  { mssv: 'PS0000', name: 'Nguyen Van A', avgPoint: 8.9, avgTraningPoint: 7, status: 'pass' },
  { mssv: 'PS0001', name: 'Nguyen Van B', avgPoint: 4.9, avgTraningPoint: 10, status: 'pass' },
];

const class2 = [
  { mssv: 'PS0002', name: 'Nguyen Van C', avgPoint: 4.9, avgTraningPoint: 10, status: 'fail' },
  { mssv: 'PS0003', name: 'Nguyen Van D', avgPoint: 10, avgTraningPoint: 10, status: 'pass' },
  { mssv: 'PS0004', name: 'Nguyen Van E', avgPoint: 10, avgTraningPoint: 2, status: 'pass' },
];

// Gộp 2 lớp, bỏ sinh viên "fail"
const allStudents = [...class1, ...class2];
const passedStudents = allStudents.filter((s) => s.status === 'pass');

// Dùng [...passedStudents] để mỗi lần sort là một bản sao riêng.
// (Code mẫu sort thẳng trên cùng một mảng nên danh sách thứ nhất bị đảo theo lần sort sau.)
const sortedByAvgPoint = [...passedStudents].sort((a, b) => b.avgPoint - a.avgPoint);
const sortedByAvgTraningPoint = [...passedStudents].sort(
  (a, b) => b.avgTraningPoint - a.avgTraningPoint
);

export const top100StudentsByAvgPoint = sortedByAvgPoint.slice(0, 100);
export const top10StudentsByAvgTraningPoint = sortedByAvgTraningPoint.slice(0, 10);
