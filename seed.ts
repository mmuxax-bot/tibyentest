import {PrismaClient, Role} from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "123456";
const TEACHER_PASSWORD = process.env.TEACHER_PASSWORD || "123456";
const STUDENT_PASSWORD = process.env.STUDENT_PASSWORD || "123456";

async function main() {
  const adminHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const teacherHash = await bcrypt.hash(TEACHER_PASSWORD, 12);
  const studentHash = await bcrypt.hash(STUDENT_PASSWORD, 12);

  const admin = await db.user.upsert({
    where: { email: "admin@tibyan.local" },
    update: { name: "TİBYAN Admin", passwordHash: adminHash, role: Role.ADMIN, active: true },
    create: { name: "TİBYAN Admin", email: "admin@tibyan.local", passwordHash: adminHash, role: Role.ADMIN }
  });

  const teacher = await db.user.upsert({
    where: { email: "teacher@tibyan.local" },
    update: { name: "Dr. Abdullah", passwordHash: teacherHash, role: Role.TEACHER, active: true },
    create: { name: "Dr. Abdullah", email: "teacher@tibyan.local", passwordHash: teacherHash, role: Role.TEACHER }
  });

  const student = await db.user.upsert({
    where: { studentId: "T0001" },
    update: { name: "Əli Əliyev", passwordHash: studentHash, role: Role.STUDENT, active: true, email: "student@tibyan.local" },
    create: { name: "Əli Əliyev", studentId: "T0001", passwordHash: studentHash, role: Role.STUDENT, email: "student@tibyan.local" }
  });

  const subjectNames = ["Ərəb dili", "Fiqh", "Hədis"];
  for (const name of subjectNames) {
    let subject = await db.subject.findFirst({ where: { name, teacherId: teacher.id } });
    if (!subject) subject = await db.subject.create({ data: { name, teacherId: teacher.id } });
    const score = name === "Hədis" ? null : name === "Ərəb dili" ? 92 : 87;
    await db.grade.upsert({
      where: { studentId_subjectId: { studentId: student.id, subjectId: subject.id } },
      update: { score },
      create: { studentId: student.id, subjectId: subject.id, score }
    });
  }

  const welcome = await db.notification.findFirst({ where: { userId: student.id, title: "Xoş gəlmisiniz" } });
  if (!welcome) {
    await db.notification.create({ data: { title: "Xoş gəlmisiniz", text: "TİBYAN Akademiyasına xoş gəlmisiniz.", userId: student.id } });
  }
  const material = await db.notification.findFirst({ where: { userId: student.id, title: "Yeni material" } });
  if (!material) {
    await db.notification.create({ data: { title: "Yeni material", text: "Ərəb dili üçün yeni material əlavə edildi.", userId: student.id } });
  }

  console.log("Seed tamamlandı.");
  console.log("Admin: admin@tibyan.local / [ADMIN_PASSWORD]");
  console.log("Teacher: teacher@tibyan.local / [TEACHER_PASSWORD]");
  console.log("Student: T0001 / [STUDENT_PASSWORD]");
}

main().catch((error) => { console.error(error); process.exit(1); }).finally(() => db.$disconnect());
