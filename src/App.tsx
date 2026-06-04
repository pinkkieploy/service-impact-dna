import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  Award,
  TrendingUp,
  CheckCircle2,
  CheckSquare,
  Square,
  MessageSquare,
} from 'lucide-react';

const dimensions = [
  { id: 'dim1', name: 'CUSTOMER FOCUS', subtitle: 'ผู้สร้างความประทับใจ' },
  { id: 'dim2', name: 'OWNERSHIP', subtitle: 'ผู้ขับเคลื่อนผลลัพธ์' },
  { id: 'dim3', name: 'GROWTH & IMPROVEMENT', subtitle: 'นักพัฒนางานบริการ' },
  { id: 'dim4', name: 'COLLABORATION', subtitle: 'ผู้เชื่อมพลังทีม' },
];

const questionsData = [
  {
    id: 1,
    dim: 'dim1',
    text: 'ก่อนส่งมอบงาน ฉันมักคิดถึงความต้องการของผู้รับงาน',
  },
  {
    id: 2,
    dim: 'dim1',
    text: 'ฉันพยายามเข้าใจปัญหาของอีกฝ่ายก่อนเสนอแนวทางแก้ไข',
  },
  {
    id: 3,
    dim: 'dim1',
    text: 'ฉันใส่ใจประสบการณ์ที่ผู้อื่นได้รับจากการทำงานร่วมกับฉัน',
  },
  {
    id: 4,
    dim: 'dim1',
    text: 'เมื่อเกิดปัญหา ฉันคำนึงถึงผลกระทบที่เกิดกับผู้อื่นเสมอ',
  },
  {
    id: 5,
    dim: 'dim1',
    text: 'ฉันมองหาวิธีทำให้ผู้รับบริการได้รับความสะดวกมากขึ้น',
  },
  { id: 6, dim: 'dim2', text: 'เมื่อพบปัญหา ฉันพยายามหาทางออกก่อนส่งต่อ' },
  {
    id: 7,
    dim: 'dim2',
    text: 'ฉันติดตามงานจนมั่นใจว่าอีกฝ่ายได้รับการช่วยเหลือ',
  },
  {
    id: 8,
    dim: 'dim2',
    text: 'ฉันไม่รีบปฏิเสธงานเพียงเพราะไม่ใช่หน้าที่โดยตรง',
  },
  { id: 9, dim: 'dim2', text: 'เมื่อเกิดข้อผิดพลาด ฉันพร้อมรับผิดชอบและแก้ไข' },
  {
    id: 10,
    dim: 'dim2',
    text: 'ฉันรู้สึกว่าความสำเร็จของทีมเป็นความรับผิดชอบของฉันด้วย',
  },
  { id: 11, dim: 'dim3', text: 'ฉันเปิดรับ Feedback เพื่อพัฒนาการทำงาน' },
  { id: 12, dim: 'dim3', text: 'ฉันเรียนรู้จากข้อผิดพลาดหรือข้อร้องเรียน' },
  { id: 13, dim: 'dim3', text: 'ฉันมองหาวิธีใหม่ในการปรับปรุงการบริการ' },
  { id: 14, dim: 'dim3', text: 'ฉันเชื่อว่าทุกคนสามารถพัฒนาทักษะการบริการได้' },
  { id: 15, dim: 'dim3', text: 'ฉันมองปัญหาเป็นโอกาสในการเรียนรู้' },
  { id: 16, dim: 'dim4', text: 'ฉันแบ่งปันข้อมูลที่ช่วยให้ทีมทำงานได้ดีขึ้น' },
  { id: 17, dim: 'dim4', text: 'ฉันพร้อมช่วยเหลือทีมอื่นเมื่อจำเป็น' },
  { id: 18, dim: 'dim4', text: 'ฉันรับฟังความคิดเห็นของผู้อื่นก่อนตัดสินใจ' },
  { id: 19, dim: 'dim4', text: 'ฉันเชื่อว่าทุกฝ่ายมีผลต่อประสบการณ์ลูกค้า' },
  { id: 20, dim: 'dim4', text: 'ฉันช่วยลดรอยต่อระหว่างหน่วยงานในการทำงาน' },
];

const scaleOptions = [
  { value: 5, label: 'เป็นประจำมาก' },
  { value: 4, label: 'เป็นประจำ' },
  { value: 3, label: 'บางครั้ง' },
  { value: 2, label: 'นาน ๆ ครั้ง' },
  { value: 1, label: 'แทบไม่เคย' },
];

const resultProfiles = {
  ambassador: {
    roleTitle: 'ทูตวัฒนธรรมบริการ',
    engRole: 'Service Culture Ambassador',
    desc: 'คุณคือ "ผู้นำทางวัฒนธรรม" อย่างแท้จริง มี Mindset การบริการที่ฝังลึกใน DNA ทั้งความเอาใจใส่ลูกค้า รับผิดชอบผลลัพธ์ และผนึกกำลังทีม คุณไม่ได้แค่ให้บริการที่ดี แต่กำลังสร้าง Ecosystem ที่ทุกคนมีหัวใจบริการ',
    strengths: [
      'เป็น Role Model ที่ถ่ายทอด Service Mindset ได้อย่างเป็นธรรมชาติ',
      'ขับเคลื่อนวัฒนธรรม Customer-Centric ทั่วทั้งองค์กร',
      'สร้างแรงบันดาลใจให้ผู้อื่นยกระดับมาตรฐานการทำงาน',
    ],
    develop: [
      'สร้างเวทีหรือพื้นที่แบ่งปัน (Knowledge Sharing) เพื่อขยายผลความสำเร็จ',
      'เป็น Mentor ช่วยเหลือทีมอื่นในการแก้ปัญหาเชิงวัฒนธรรม',
    ],
  },
  balanced: {
    roleTitle: 'ผู้เชี่ยวชาญบริการรอบด้าน',
    engRole: 'Balanced Service Professional',
    desc: 'คุณมี Service Mindset ที่สมดุล เป็นเสาหลักที่รักษามาตรฐานการบริการขององค์กรให้มั่นคง ไม่ว่าสถานการณ์จะกดดันแค่ไหน คุณสามารถรักษาความสม่ำเสมอและส่งต่อพลังบวกให้กับระบบนิเวศการทำงาน',
    strengths: [
      'มีความฉลาดทางอารมณ์ (EQ) สูง รับมือกับความคาดหวังที่หลากหลายได้',
      'เป็นตัวเชื่อมโยงมาตรฐานบริการให้เป็นไปในทิศทางเดียวกัน',
      'สร้างความไว้วางใจระดับองค์กรผ่านความสม่ำเสมอ',
    ],
    develop: [
      'ท้าทายตนเองก้าวออกจาก Comfort Zone เพื่อสร้างสรรค์บริการรูปแบบใหม่',
      'เป็นกระบอกเสียงในการนำเสนอแนวทางปรับปรุงระดับองค์กร',
    ],
  },
  champion: {
    roleTitle: 'ยอดนักบริการที่มุ่งผลลัพธ์',
    engRole: 'Service Champion',
    desc: 'คุณมี Mindset ของ "ผู้พิชิตใจลูกค้า" มุ่งมั่นขั้นสุดที่จะส่งมอบผลลัพธ์ที่เป็นเลิศพร้อมประสบการณ์ที่น่าจดจำ คุณปลูกฝังวัฒนธรรมความสำนึกรับผิดชอบ (Accountability) และไม่ยอมแพ้จนกว่าลูกค้าจะพึงพอใจสูงสุด',
    strengths: [
      'กัดไม่ปล่อยเพื่อเป้าหมายและการแก้ปัญหาให้ลูกค้า',
      'สร้างมาตรฐาน "ทำได้จริงและทำได้ดี" ให้ทีมเห็นเป็นแบบอย่าง',
      'เปลี่ยนข้อร้องเรียนเป็นความเชื่อมั่น',
    ],
    develop: [
      'ถ่ายทอดเทคนิคการมุ่งเป้าหมายโดยไม่สร้างความกดดันให้คนรอบข้าง',
      'ขยายมุมมองจากการแก้ปัญหาเฉพาะหน้า สู่การป้องกันปัญหาระยะยาว',
    ],
  },
  relationship: {
    roleTitle: 'นักสร้างสายสัมพันธ์',
    engRole: 'Relationship Builder',
    desc: 'คุณขับเคลื่อนวัฒนธรรมองค์กรด้วย "Empathy" คุณเชื่อว่าบริการที่ยิ่งใหญ่เริ่มจากความสัมพันธ์ที่แข็งแรง ทั้งกับลูกค้าและคนในทีม คุณเป็นดั่งกาวใจที่เชื่อมโยงทุกคนด้วยทัศนคติเชิงบวก',
    strengths: [
      'สร้าง Trust และความสบายใจให้กับทุกฝ่ายที่เกี่ยวข้อง',
      'สลายไซโล (Silo) ข้ามสายงานด้วยการสื่อสารที่จริงใจ',
      'มองเห็นความต้องการแฝง (Unmet Needs) ของผู้อื่น',
    ],
    develop: [
      'ใช้ความสัมพันธ์ที่ดีในการผลักดันเป้าหมายทางธุรกิจที่ท้าทาย',
      'กล้าให้ฟีดแบ็ก (Constructive Feedback) เพื่อพัฒนาทีมอย่างตรงไปตรงมา',
    ],
  },
  change_driver: {
    roleTitle: 'ผู้นำการเปลี่ยนแปลง',
    engRole: 'Change Driver',
    desc: 'คุณมี Growth Mindset และเป็น "ตัวเร่งปฏิกิริยา" (Catalyst) ในการปรับปรุงงาน คุณไม่ทนกับสถานะเดิม (Status Quo) หากเห็นว่าสามารถทำให้ดีขึ้นได้ เพื่อยกระดับมาตรฐานและประโยชน์ของภาพรวม',
    strengths: [
      'กล้าท้าทายกระบวนการเดิมๆ เพื่อยกระดับประสบการณ์บริการ',
      'มีความรับผิดชอบสูงในการนำร่องความเปลี่ยนแปลง',
      'เปลี่ยนปัญหาเรื้อรังเป็นนวัตกรรมใหม่',
    ],
    develop: [
      'บริหารการเปลี่ยนแปลงโดยดึงเพื่อนร่วมทีมให้พร้อมใจเดินไปด้วยกัน',
      'รับฟังความกังวลของทีมเมื่อต้องปรับตัวกับสิ่งใหม่',
    ],
  },
  future_builder: {
    roleTitle: 'ผู้สร้างทีมสู่อนาคต',
    engRole: 'Future Team Builder',
    desc: 'คุณให้ความสำคัญกับ "Ecosystem of Learning" คุณเชื่อว่าพนักงานที่เก่งและมีความสุข จะส่งมอบบริการที่ยอดเยี่ยม คุณจึงมุ่งเน้นสร้างทีมเวิร์กและบ่มเพาะศักยภาพของคนรอบข้างเพื่อองค์กรในอนาคต',
    strengths: [
      'ส่งเสริมวัฒนธรรมการให้ Feedback และการเรียนรู้ร่วมกัน',
      'สร้าง Psychological Safety (พื้นที่ปลอดภัย) ให้ทีมกล้าคิดกล้าทำ',
      'ยกระดับขีดความสามารถของคนรอบตัว',
    ],
    develop: [
      'เชื่อมโยงการพัฒนาทีมให้เข้ากับเป้าหมายความสำเร็จของลูกค้าอย่างเป็นรูปธรรม',
      'เพิ่มความเข้มข้นในการติดตามผลลัพธ์ของงานให้จบกระบวนการ',
    ],
  },
  advocate: {
    roleTitle: 'ผู้สร้างความประทับใจ',
    engRole: 'Customer Advocate',
    desc: 'Mindset ของคุณคือ "Customer First" คุณเป็นเสมือนกระบอกเสียงของลูกค้าในองค์กร คอยสะท้อนมุมมองของผู้ใช้บริการ เพื่อดึงให้ทุกฝ่ายกลับมาโฟกัสที่หัวใจหลักของการมีอยู่ขององค์กร',
    strengths: [
      'มี Customer Empathy สูง เข้าอกเข้าใจความรู้สึกของลูกค้าอย่างลึกซึ้ง',
      'เป็นตัวแทนเรียกร้องประสบการณ์ที่ดีที่สุดให้ผู้รับบริการ',
      'ใส่ใจรายละเอียดเล็กๆ ที่สร้างความประทับใจมหาศาล',
    ],
    develop: [
      'ผสานความต้องการของลูกค้าเข้ากับข้อจำกัดทางทรัพยากรขององค์กรอย่างสมดุล',
      'กล้าลุกขึ้นมาขับเคลื่อนกระบวนการข้ามสายงานเพื่อให้งานสำเร็จ',
    ],
  },
  service_driver: {
    roleTitle: 'ผู้ขับเคลื่อนผลลัพธ์',
    engRole: 'Service Driver',
    desc: 'คุณเป็นแบบอย่างของวัฒนธรรม "Accountability" เมื่อรับปากแล้ว ต้องทำให้ได้และต้องทำให้ดี คุณมี Ownership Mindset เต็มเปี่ยม ซึ่งเป็นรากฐานของความน่าเชื่อถือที่แข็งแกร่งที่สุดขององค์กร',
    strengths: [
      'มีความเป็นเจ้าของงานสูง (Sense of Ownership)',
      'ขจัดปัญหาการเกี่ยงงานหรือปล่อยปละละเลยในองค์กร',
      'ตัดสินใจเด็ดขาดเพื่อบรรเทาปัญหาของลูกค้าอย่างทันท่วงที',
    ],
    develop: [
      'เปิดรับฟังมุมมองจากทีมเพื่อหาวิธีที่ดีกว่า ไม่จำเป็นต้องแบกรับทุกอย่างไว้คนเดียว',
      'กระจายความรับผิดชอบและสร้าง Ownership ให้คนอื่นในทีม',
    ],
  },
  innovator: {
    roleTitle: 'นักพัฒนางานบริการ',
    engRole: 'Service Innovator',
    desc: 'คุณคือฟันเฟืองสำคัญที่ทำให้องค์กรมีวัฒนธรรม "Continuous Improvement" คุณมองทุกคำติชมเป็นขุมทรัพย์ในการต่อยอด เพื่อออกแบบมาตรฐานการบริการที่ล้ำหน้าและตอบโจทย์วิสัยทัศน์องค์กร',
    strengths: [
      'มี Growth Mindset มองวิกฤตเป็นโอกาสในการยกระดับบริการ',
      'เรียนรู้และปรับใช้ทักษะใหม่ๆ อย่างรวดเร็ว (Agility)',
      'กระตุ้นให้องค์กรไม่หยุดนิ่งและพร้อมรับมือกับการเปลี่ยนแปลง',
    ],
    develop: [
      'นำเสนอไอเดียให้เป็นรูปธรรมและสามารถปฏิบัติได้จริง (Execution)',
      'สื่อสารวิสัยทัศน์ให้คนรอบข้างเข้าใจและพร้อมให้ความร่วมมือ',
    ],
  },
  connector: {
    roleTitle: 'ผู้เชื่อมพลังทีม',
    engRole: 'Team Connector',
    desc: 'คุณสะท้อนวัฒนธรรม "One Team" คุณเชื่อว่าความสำเร็จเกิดขึ้นไม่ได้ด้วยตัวคนเดียว คุณเป็นสะพานเชื่อมโยงความร่วมมือ เพื่อให้การเดินทางของลูกค้า (Customer Journey) ไร้รอยสะดุด',
    strengths: [
      'สลายกำแพงระหว่างหน่วยงาน (Silo Busting)',
      'สร้างบรรยากาศการทำงานแบบมีส่วนร่วม (Inclusive)',
      'แก้ปัญหาความขัดแย้งเชิงสร้างสรรค์เพื่อเป้าหมายขององค์กร',
    ],
    develop: [
      'เพิ่มความชัดเจนในการเป็นผู้นำเพื่อขับเคลื่อนโปรเจกต์ข้ามแผนก',
      'กล้าตัดสินใจชี้ขาดเมื่อเกิดความเห็นที่ไม่ตรงกันเพื่อรักษาสปีดของงาน',
    ],
  },
};

// 🔴 นำ URL ของเว็บแอป (Web app URL) จาก Google Apps Script มาวางในเครื่องหมายคำพูดด้านล่างนี้ 🔴
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxM-zyr4_jadH8J-bZJzDixdDCAHdn1uE0q11BAjBEw0npX78czoCTmOBXZ9hx9I3-v/exec';

export default function AssessmentApp() {
  const [screen, setScreen] = useState('start'); // start, intro, quiz, result
  const [userData, setUserData] = useState({ name: '', department: '' });
  const [pdpaAccepted, setPdpaAccepted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  // ฟังก์ชันคำนวณและส่งข้อมูลลง Google Sheet อัตโนมัติเมื่อเข้าสู่หน้าผลลัพธ์
  useEffect(() => {
    if (
      screen === 'result' &&
      GOOGLE_SCRIPT_URL !== 'วางลิงก์_GOOGLE_SCRIPT_ของคุณตรงนี้' &&
      GOOGLE_SCRIPT_URL !== ''
    ) {
      const cf = calculateScore('dim1');
      const ow = calculateScore('dim2');
      const gi = calculateScore('dim3');
      const co = calculateScore('dim4');

      // ตรวจสอบ Profile เหมือนในหน้าผลลัพธ์
      const scoresObj = { CF: cf, OW: ow, GI: gi, CO: co };
      const sortedKeys = Object.entries(scoresObj)
        .map(([id, score]) => ({ id, score }))
        .sort((a, b) => b.score - a.score);
      const top1 = sortedKeys[0];
      const top2 = sortedKeys[1];
      const maxScore = top1.score;
      const minScore = sortedKeys[3].score;
      const isTop2 = (dimA, dimB) =>
        [top1.id, top2.id].includes(dimA) && [top1.id, top2.id].includes(dimB);

      let profileKey = 'connector';
      if (cf >= 20 && ow >= 20 && gi >= 20 && co >= 20)
        profileKey = 'ambassador';
      else if (
        [cf, ow, gi, co].every((s) => s >= 16 && s <= 20) &&
        maxScore - minScore <= 3
      )
        profileKey = 'balanced';
      else if (isTop2('CF', 'OW') && Math.abs(top1.score - top2.score) <= 2)
        profileKey = 'champion';
      else if (isTop2('CF', 'CO') && Math.abs(top1.score - top2.score) <= 2)
        profileKey = 'relationship';
      else if (isTop2('OW', 'GI') && Math.abs(top1.score - top2.score) <= 2)
        profileKey = 'change_driver';
      else if (isTop2('GI', 'CO') && Math.abs(top1.score - top2.score) <= 2)
        profileKey = 'future_builder';
      else if (top1.id === 'CF' && top1.score - top2.score >= 3)
        profileKey = 'advocate';
      else if (top1.id === 'OW' && top1.score - top2.score >= 3)
        profileKey = 'service_driver';
      else if (top1.id === 'GI' && top1.score - top2.score >= 3)
        profileKey = 'innovator';

      const payload = {
        name: userData.name,
        department: userData.department || '-',
        cf: cf,
        ow: ow,
        gi: gi,
        co: co,
        profile: resultProfiles[profileKey].roleTitle, // ส่งชื่อสไตล์ภาษาไทยไปบันทึก
      };

      // ยิงข้อมูลแบบเบื้องหลัง (Background request)
      fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // บังคับ no-cors เพื่อป้องกันบราวเซอร์บล็อคการยิงข้ามโดเมน
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }).catch((err) => console.error('ไม่สามารถบันทึกข้อมูลได้', err));
    }
  }, [screen]); // คำสั่งนี้จะทำงานเมื่อ State ของ screen เปลี่ยนแปลง

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleStart = () => {
    if (userData.name.trim() && pdpaAccepted) {
      setScreen('intro');
    }
  };

  const handleStartQuiz = () => {
    setScreen('quiz');
  };

  const handleAnswer = (score) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const currentQ = questionsData[currentQIndex];
    setAnswers((prev) => ({ ...prev, [currentQ.id]: score }));

    setTimeout(() => {
      if (currentQIndex < questionsData.length - 1) {
        setCurrentQIndex((prev) => prev + 1);
      } else {
        setScreen('result');
      }
      setIsTransitioning(false);
    }, 400);
  };

  const calculateScore = (dimId) => {
    const dimQuestions = questionsData.filter((q) => q.dim === dimId);
    let total = 0;
    dimQuestions.forEach((q) => {
      total += answers[q.id] || 0;
    });
    return total;
  };

  const resetAssessment = () => {
    setScreen('start');
    setUserData({ name: '', department: '' });
    setPdpaAccepted(false);
    setCurrentQIndex(0);
    setAnswers({});
    setIsTransitioning(false);
  };

  const renderStartScreen = () => (
    <div className="flex flex-col items-center animate-fade-in w-full max-w-2xl mx-auto py-8">
      <div className="w-16 h-16 bg-[#1A2E25] rounded-full flex items-center justify-center mb-6 shadow-md text-[#C19A5B]">
        <MessageSquare size={32} />
      </div>

      <h1 className="text-3xl md:text-4xl font-extrabold text-[#1A2E25] mb-2 text-center tracking-tight">
        Service Impact DNA
      </h1>
      <h2 className="text-[#C19A5B] font-bold tracking-[0.2em] text-sm md:text-base mb-4 uppercase">
        Assessment™
      </h2>
      <p className="text-gray-500 font-medium text-sm md:text-base mb-10 text-center">
        ร่วมค้นพบค่านิยม พลังขับเคลื่อน และทัศนคติบริการในอุดมคติของคุณ
      </p>

      {/* Copyright Notice */}
      <div className="w-full bg-[#FCFAEF] border border-[#F0E6D2] rounded-2xl p-5 mb-8 flex items-start gap-4">
        <GraduationCap className="text-[#C19A5B] shrink-0 mt-1" size={24} />
        <p className="text-[#1A2E25] font-semibold text-sm leading-relaxed">
          แบบทดสอบนี้เป็นลิขสิทธิ์การเรียนรู้ที่ออกแบบและใช้ภายในหลักสูตรของ{' '}
          <br className="hidden md:block" />
          <span className="text-[#C19A5B]">
            อาจารย์นริศรา เชี่ยวพัฒนาเจริญ
          </span>{' '}
          เท่านั้น
        </p>
      </div>

      <div className="w-full space-y-6 mb-8">
        <div>
          <label className="block text-sm font-bold text-[#1A2E25] mb-2">
            ชื่อ - นามสกุล *
          </label>
          <input
            type="text"
            name="name"
            value={userData.name}
            onChange={handleInputChange}
            placeholder="กรุณากรอกชื่อและนามสกุลของคุณ"
            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1A2E25] focus:ring-1 focus:ring-[#1A2E25] transition-all bg-gray-50/50"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-[#1A2E25] mb-2">
            แผนก / สังกัดหน่วยงาน
          </label>
          <input
            type="text"
            name="department"
            value={userData.department}
            onChange={handleInputChange}
            placeholder="เช่น บริการลูกค้า, การตลาด, ไอที"
            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1A2E25] focus:ring-1 focus:ring-[#1A2E25] transition-all bg-gray-50/50"
          />
        </div>
      </div>

      {/* PDPA Section */}
      <div className="w-full bg-[#FAFAFA] border border-gray-100 rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck size={20} className="text-[#C19A5B]" />
          <h3 className="font-bold text-[#1A2E25]">
            การคุ้มครองข้อมูลส่วนบุคคล (PDPA)
          </h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed mb-6 font-medium">
          ข้าพเจ้ายินยอมให้สถาบันยกระดับมาตรฐานบริการจัดเก็บ ประมวลผล
          และวิเคราะห์ข้อมูลส่วนบุคคล ได้แก่ ชื่อ สังกัด
          และผลคะแนนตอบคำถามที่ได้รับจากแบบประเมินนี้
          เพื่อวัตถุประสงค์ในการสร้างคำแนะนำและพัฒนาทักษะรายบุคคล
          โดยจะไม่มีการนำข้อมูลส่วนบุคคลดังกล่าวไปจัดจำหน่ายหรือส่งต่อไปยังภายนอกองค์กรโดยเด็ดขาด
        </p>
        <button
          onClick={() => setPdpaAccepted(!pdpaAccepted)}
          className="flex items-center gap-3 text-[#1A2E25] font-bold group"
        >
          {pdpaAccepted ? (
            <CheckSquare size={24} className="text-[#1A2E25]" />
          ) : (
            <Square
              size={24}
              className="text-gray-300 group-hover:text-[#1A2E25] transition-colors"
            />
          )}
          ฉันยอมรับนโยบายความเป็นส่วนตัวและให้ความยินยอมตามเงื่อนไข
        </button>
      </div>

      <button
        onClick={handleStart}
        disabled={!userData.name.trim() || !pdpaAccepted}
        className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
          userData.name.trim() && pdpaAccepted
            ? 'bg-[#1A2E25] hover:bg-[#2A4C3B] text-white shadow-lg'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        เริ่มทำแบบประเมิน <ArrowRight size={20} />
      </button>
    </div>
  );

  const renderIntroScreen = () => (
    <div className="flex flex-col items-center animate-fade-in w-full max-w-3xl mx-auto py-8">
      <div className="border border-[#C19A5B] text-[#C19A5B] px-6 py-2 rounded-full text-xs font-bold tracking-widest mb-8 uppercase">
        Welcome {userData.name}
      </div>

      <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A2E25] mb-4 text-center">
        คุณสร้างคุณค่าในรูปแบบใด?
      </h2>
      <p className="text-[#C19A5B] font-bold text-sm md:text-base mb-10 text-center">
        "เป้าหมายไม่ใช่การค้นหาคำตอบว่าผ่านหรือล้มเหลว"
      </p>

      <div className="w-full text-left space-y-6 mb-10">
        <p className="text-gray-600 leading-relaxed font-medium">
          แบบประเมิน{' '}
          <span className="font-bold text-[#1A2E25]">Service Impact DNA™</span>{' '}
          จะ{' '}
          <span className="font-bold text-[#1A2E25]">
            ไม่ออกผลมาเป็นความเก่งหรือไม่เก่ง หรือบอกว่า "ผ่าน/ไม่ผ่าน"
          </span>{' '}
          แต่ถูกออกแบบมาเพื่อสะท้อนความถนัดเชิงทัศนคติของคุณว่า:
        </p>
        <p className="text-xl md:text-2xl font-bold text-[#C19A5B] text-center italic py-4">
          "คุณมีพลังบริการด้านไหนโดดเด่นมากที่สุด
          และมิติใดจะช่วยยกระดับความสำเร็จในอาชีพของคุณได้อย่างก้าวกระโดด"
        </p>
        <p className="text-gray-600 leading-relaxed font-medium">
          แบบทดสอบจะวัดพฤติกรรมการตัดสินใจและทัศนคติของคุณครอบคลุม{' '}
          <span className="font-bold text-[#1A2E25]">
            4 มิติการบริการระดับสูง
          </span>{' '}
          ดังนี้:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-10">
        <div className="border border-gray-100 bg-[#FAFAFA] rounded-2xl p-5 flex items-start gap-4">
          <div className="w-2 h-2 rounded-full bg-[#C19A5B] mt-2"></div>
          <div>
            <h4 className="text-xs font-bold text-[#C19A5B] uppercase tracking-wider mb-1">
              01 / Customer Focus
            </h4>
            <p className="font-bold text-[#1A2E25]">
              "มองเห็นความต้องการของผู้รับบริการ"
            </p>
          </div>
        </div>
        <div className="border border-gray-100 bg-[#FAFAFA] rounded-2xl p-5 flex items-start gap-4">
          <div className="w-2 h-2 rounded-full bg-[#C19A5B] mt-2"></div>
          <div>
            <h4 className="text-xs font-bold text-[#C19A5B] uppercase tracking-wider mb-1">
              02 / Ownership
            </h4>
            <p className="font-bold text-[#1A2E25]">
              "รับผิดชอบต่อผลลัพธ์การบริการ"
            </p>
          </div>
        </div>
        <div className="border border-gray-100 bg-[#FAFAFA] rounded-2xl p-5 flex items-start gap-4">
          <div className="w-2 h-2 rounded-full bg-[#C19A5B] mt-2"></div>
          <div>
            <h4 className="text-xs font-bold text-[#C19A5B] uppercase tracking-wider mb-1">
              03 / Growth & Improvement
            </h4>
            <p className="font-bold text-[#1A2E25]">
              "เรียนรู้ พัฒนา ปรับปรุงต่อเนื่อง"
            </p>
          </div>
        </div>
        <div className="border border-gray-100 bg-[#FAFAFA] rounded-2xl p-5 flex items-start gap-4">
          <div className="w-2 h-2 rounded-full bg-[#C19A5B] mt-2"></div>
          <div>
            <h4 className="text-xs font-bold text-[#C19A5B] uppercase tracking-wider mb-1">
              04 / Collaboration
            </h4>
            <p className="font-bold text-[#1A2E25]">
              "สร้างความสำเร็จข้ามสายงานร่วมกัน"
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#FCFAEF] border border-[#F0E6D2] rounded-2xl p-6 mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full border-2 border-[#C19A5B] text-[#C19A5B] flex items-center justify-center font-bold text-xs">
            !
          </div>
          <h3 className="font-bold text-[#1A2E25]">
            คำแนะนำสำคัญเพื่อความเที่ยงตรง:
          </h3>
        </div>
        <ul className="space-y-2 text-sm font-medium text-gray-600 ml-8 list-disc">
          <li>
            มีแบบประเมินทั้งหมด 20 ข้อคำถามสั้น (ใช้เวลาเพียง 3-5 นาทีเท่านั้น)
          </li>
          <li>
            กรุณาตอบตามความเป็นจริงหรือพฤติกรรมสะท้อนกลับที่ตรงตัวที่สุดในปัจจุบัน
          </li>
          <li>คำตอบไม่มีถูก ไม่มีผิด ทุกคำตอบบอกถึงตัวตนของคุณ</li>
        </ul>
      </div>

      <button
        onClick={handleStartQuiz}
        className="w-full md:w-auto px-12 py-4 bg-[#1A2E25] hover:bg-[#2A4C3B] text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
      >
        เข้าสู่แบบประเมิน <ArrowRight size={20} />
      </button>
    </div>
  );

  const renderQuizScreen = () => {
    const currentQ = questionsData[currentQIndex];
    if (!currentQ) return null;

    const progress = (currentQIndex / questionsData.length) * 100;

    return (
      <div className="flex flex-col items-center animate-fade-in w-full max-w-2xl mx-auto py-8">
        {/* Progress Bar */}
        <div className="w-full mb-10">
          <div className="flex justify-between text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">
            <span>Progress</span>
            <span className="text-[#C19A5B]">
              {currentQIndex + 1} / {questionsData.length}
            </span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1A2E25] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Area */}
        <div className="w-full bg-white border border-gray-100 shadow-sm rounded-3xl p-8 md:p-12 mb-10 min-h-[220px] flex flex-col justify-center relative">
          <div className="absolute top-0 left-8 transform -translate-y-1/2 bg-[#C19A5B] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            Question {currentQIndex + 1}
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-[#1A2E25] text-center leading-relaxed">
            "{currentQ.text}"
          </h2>
        </div>

        {/* Options */}
        <div className="w-full flex flex-col gap-3">
          {scaleOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(option.value)}
              disabled={isTransitioning}
              className={`w-full p-4 md:p-5 rounded-2xl border-2 text-left font-semibold transition-all flex items-center justify-between group
                ${
                  answers[currentQ.id] === option.value
                    ? 'border-[#1A2E25] bg-[#FAFAFA] text-[#1A2E25]'
                    : 'border-gray-100 bg-white text-gray-600 hover:border-[#C19A5B] hover:text-[#1A2E25]'
                } ${isTransitioning ? 'cursor-not-allowed opacity-80' : ''}
              `}
            >
              <span className="text-base md:text-lg">{option.label}</span>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors
                ${
                  answers[currentQ.id] === option.value
                    ? 'bg-[#1A2E25] text-white'
                    : 'bg-gray-100 text-gray-400 group-hover:bg-[#C19A5B] group-hover:text-white'
                }
              `}
              >
                {option.value}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderResultScreen = () => {
    // 1. ดึงคะแนนแยกตามมิติเพื่อนำเข้า Logic เงื่อนไข
    const cf = calculateScore('dim1');
    const ow = calculateScore('dim2');
    const gi = calculateScore('dim3');
    const co = calculateScore('dim4');

    const scoresObj = { CF: cf, OW: ow, GI: gi, CO: co };
    const sortedKeys = Object.entries(scoresObj)
      .map(([id, score]) => ({ id, score }))
      .sort((a, b) => b.score - a.score);

    const top1 = sortedKeys[0];
    const top2 = sortedKeys[1];
    const maxScore = top1.score;
    const minScore = sortedKeys[3].score;

    // Helper: เช็คว่าตัวแปร 2 ตัวนี้เป็น Top 2 หรือไม่ (ไม่สนลำดับ 1 หรือ 2)
    const isTop2 = (dimA, dimB) => {
      const top2Ids = [top1.id, top2.id];
      return top2Ids.includes(dimA) && top2Ids.includes(dimB);
    };

    // 2. วิเคราะห์ผลตามเงื่อนไข (Rule Engine) ที่ผู้ใช้ระบุอย่างละเอียด
    let profileKey = 'connector'; // Fallback Default

    if (cf >= 20 && ow >= 20 && gi >= 20 && co >= 20) {
      profileKey = 'ambassador';
    } else if (
      [cf, ow, gi, co].every((s) => s >= 16 && s <= 20) &&
      maxScore - minScore <= 3
    ) {
      profileKey = 'balanced';
    } else if (isTop2('CF', 'OW') && Math.abs(top1.score - top2.score) <= 2) {
      profileKey = 'champion';
    } else if (isTop2('CF', 'CO') && Math.abs(top1.score - top2.score) <= 2) {
      profileKey = 'relationship';
    } else if (isTop2('OW', 'GI') && Math.abs(top1.score - top2.score) <= 2) {
      profileKey = 'change_driver';
    } else if (isTop2('GI', 'CO') && Math.abs(top1.score - top2.score) <= 2) {
      profileKey = 'future_builder';
    } else if (top1.id === 'CF' && top1.score - top2.score >= 3) {
      profileKey = 'advocate';
    } else if (top1.id === 'OW' && top1.score - top2.score >= 3) {
      profileKey = 'service_driver';
    } else if (top1.id === 'GI' && top1.score - top2.score >= 3) {
      profileKey = 'innovator';
    } else {
      // Default: Team Connector (CO สูงสุด หรืออื่นๆ นอกเหนือเงื่อนไข)
      profileKey = 'connector';
    }

    const primaryData = resultProfiles[profileKey];

    // Helper: ข้อมูลสำหรับแสดงผลรายมิติ (Dimensional Rating) ตามช่วงคะแนน (เต็ม 25)
    const getDimensionRating = (score) => {
      if (score >= 21) {
        return {
          badge: '⭐ Role Model',
          badgeBg: 'bg-green-50 text-green-700 border border-green-200',
          quote: 'เป็นจุดแข็งที่โดดเด่นและควรเป็นแบบอย่าง',
          desc: 'มิตินี้เป็นความถนัดของคุณ สามารถใช้ทักษะนี้เป็นพลังขับเคลื่อนหลักในการทำงาน และเป็นต้นแบบที่ดีให้กับทีมได้ทันที',
        };
      } else if (score >= 16) {
        return {
          badge: '✅ Effective',
          badgeBg: 'bg-blue-50 text-blue-700 border border-blue-200',
          quote: 'อยู่ในระดับมาตรฐานที่สามารถต่อยอดได้',
          desc: 'คุณมีพฤติกรรมเชิงบวกในมิตินี้อย่างสม่ำเสมอ สามารถพัฒนาเพิ่มเติมเพื่อยกระดับสู่การเป็นผู้นำด้านการบริการได้',
        };
      } else {
        return {
          badge: '🎯 Development Priority',
          badgeBg: 'bg-[#FDF2F2] text-[#E02424] border border-[#FDE8E8]',
          quote: 'เป็นพื้นที่สำคัญที่ควรได้รับการพัฒนา',
          desc: 'มิตินี้ถือเป็นโฟกัสเร่งด่วนในการอบรมพัฒนาพฤติกรรม เพื่อช่วยป้องกันอุปสรรคและความเสี่ยงในการทำงานประสานงานที่อาจส่งผลลบภาพรวม',
        };
      }
    };

    const dimensionalDetails = [
      {
        id: 'dim1',
        name: 'CUSTOMER FOCUS',
        thTitle: 'การมองเห็นความต้องการของผู้รับบริการ',
        score: cf,
      },
      {
        id: 'dim2',
        name: 'OWNERSHIP',
        thTitle: 'ความรับผิดชอบและเป็นเจ้าของผลลัพธ์',
        score: ow,
      },
      {
        id: 'dim3',
        name: 'GROWTH & IMPROVEMENT',
        thTitle: 'การมุ่งมั่นปรับปรุงและพัฒนาต่อเนื่อง',
        score: gi,
      },
      {
        id: 'dim4',
        name: 'COLLABORATION',
        thTitle: 'การสร้างพันธมิตรและร่วมมือข้ามสายงาน',
        score: co,
      },
    ];

    return (
      <div className="flex flex-col items-center animate-fade-in w-full max-w-4xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-[#C19A5B] font-bold tracking-widest text-xs md:text-sm mb-3 uppercase">
            Assessment Result
          </h2>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1A2E25] mb-2">
            {userData.name}
          </h1>
          {userData.department && (
            <p className="text-gray-500 font-medium">{userData.department}</p>
          )}
        </div>

        {/* Section 1: การแปลผลรายบุคคล (สไตล์ที่โดดเด่นที่สุด) เอาไว้บนสุด */}
        <div className="w-full bg-[#FCFAEF] border border-[#F0E6D2] rounded-2xl p-6 md:p-8 mb-10 shadow-sm relative overflow-hidden">
          {/* Decorative element */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C19A5B] opacity-10 rounded-full blur-2xl"></div>

          <div className="flex flex-col items-center text-center mb-8 relative z-10">
            <div className="w-16 h-16 bg-[#1A2E25] text-[#C19A5B] rounded-full flex items-center justify-center mb-4 shadow-md">
              <Award size={32} />
            </div>
            <p className="text-sm font-bold text-[#C19A5B] mb-2 tracking-widest uppercase">
              สไตล์ที่โดดเด่นที่สุดของคุณ
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1A2E25] mb-1">
              {primaryData.roleTitle}
            </h2>
            <h3 className="text-base md:text-lg text-[#C19A5B] font-bold mb-5">
              ({primaryData.engRole})
            </h3>
            <p className="text-gray-700 leading-relaxed max-w-2xl font-medium text-sm md:text-base">
              {primaryData.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#F0E6D2] relative z-10">
            {/* จุดแข็ง */}
            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 size={20} className="text-[#1A2E25]" />
                <h4 className="font-bold text-[#1A2E25] text-base md:text-lg">
                  จุดแข็ง
                </h4>
              </div>
              <ul className="space-y-3">
                {primaryData.strengths.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-gray-600 font-medium text-sm md:text-base"
                  >
                    <span className="text-[#C19A5B] mt-0.5">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* พัฒนาต่อ */}
            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={20} className="text-[#C19A5B]" />
                <h4 className="font-bold text-[#1A2E25] text-base md:text-lg">
                  พัฒนาต่อ
                </h4>
              </div>
              <ul className="space-y-3">
                {primaryData.develop.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-gray-600 font-medium text-sm md:text-base"
                  >
                    <span className="text-[#C19A5B] mt-0.5">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Section 2: บทประเมินระดับพฤติกรรมในแต่ละมิติ (Dimensional Rating) */}
        <div className="w-full mb-12">
          <div className="mb-6">
            <h3 className="text-xl md:text-2xl font-extrabold text-[#1A2E25] mb-2">
              บทประเมินระดับพฤติกรรมในแต่ละมิติ (Dimensional Rating)
            </h3>
            <p className="text-gray-500 font-medium text-sm md:text-base">
              วิเคราะห์ผลคะแนนอย่างละเอียดแบบเฉพาะเจาะจงรายมิติการประเมิน
              พร้อมป้ายจำแนกระดับทักษะสะท้อนกลับความสมดุล
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {dimensionalDetails.map((dim) => {
              const rating = getDimensionRating(dim.score);
              return (
                <div
                  key={dim.id}
                  className="bg-white rounded-[1.25rem] border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xs font-bold text-gray-800 tracking-wider uppercase mt-1">
                      {dim.name}
                    </h4>
                    <span
                      className={`text-[11px] md:text-xs font-bold px-3 py-1 rounded-full ${rating.badgeBg}`}
                    >
                      {rating.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="mb-4">
                    <h5 className="font-bold text-gray-900 text-base md:text-lg mb-1">
                      {dim.thTitle}
                    </h5>
                    <p className="text-[#C19A5B] font-bold text-sm">
                      "{rating.quote}"
                    </p>
                  </div>

                  {/* Summary Footer */}
                  <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium">
                    <span className="font-bold text-gray-700">
                      (สรุปผลคะแนน {dim.score}/25):
                    </span>{' '}
                    {rating.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reset Button */}
        <button
          onClick={resetAssessment}
          className="px-8 py-4 bg-white border border-gray-200 hover:border-[#1A2E25] hover:text-[#1A2E25] text-gray-500 font-bold rounded-xl transition-all shadow-sm"
        >
          ทำแบบประเมินอีกครั้ง (เริ่มต้นใหม่)
        </button>
      </div>
    );
  };

  return (
    <div
      className="min-h-screen bg-[#FDFDFC] flex items-center justify-center p-4 md:p-8 font-sans"
      style={{ fontFamily: "'Sarabun', sans-serif" }}
    >
      {/* Import Fonts */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Sarabun:wght@300;400;500;600;700&display=swap');
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
      `,
        }}
      />

      <div className="w-full max-w-4xl bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 md:p-12 min-h-[600px] flex flex-col relative overflow-hidden border border-gray-100/50">
        {/* Subtle Decorative Top Line */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#1A2E25] via-[#2A4C3B] to-[#C19A5B]"></div>

        <div className="flex-1 w-full h-full flex flex-col justify-center">
          {screen === 'start' && renderStartScreen()}
          {screen === 'intro' && renderIntroScreen()}
          {screen === 'quiz' && renderQuizScreen()}
          {screen === 'result' && renderResultScreen()}
        </div>
      </div>
    </div>
  );
}
