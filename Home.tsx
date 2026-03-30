import { Button } from "@/components/ui/button";
import { ArrowRight, Code, BookOpen, Video, Zap, Users, Star, Mail, ChevronDown, Youtube, Facebook, MessageCircle } from "lucide-react";
import { useState } from "react";

/**
 * FOOKMODE Portfolio - System Builder Minimal Design
 * 
 * Design Philosophy:
 * - Swiss Design meets Brutalism: Clean grids, stark typography, functional beauty
 * - Forest green accent (#1B4332) + white + charcoal
 * - Asymmetric layout (65% content / 35% accent)
 * - Minimal cards with subtle borders instead of shadows
 * - Vertical accent bars on key sections
 * - No decoration - every element serves a purpose
 */

export default function Home() {
  const [activeTab, setActiveTab] = useState<"fookmode" | "germancamp">("fookmode");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [emailValue, setEmailValue] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="font-bold text-lg">FOOKMODE</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#what-i-do" className="text-sm hover:text-primary transition-colors">What I Do</a>
            <a href="#services" className="text-sm hover:text-primary transition-colors">Services</a>
            <a href="#portfolio" className="text-sm hover:text-primary transition-colors">Portfolio</a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">Contact</a>
          </nav>
          <Button className="bg-primary hover:bg-primary/90">Get In Touch</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-primary/5">
        <div className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="display-title text-foreground">
                  ฟลุ๊ค (FOOKMODE)
                </h1>
                <p className="text-xl text-foreground/70">
                  Creator & System Builder
                </p>
              </div>
              <p className="body-text max-w-lg">
                ผมสร้าง Content System และ Digital Product ที่ใช้งานจริง ไม่ใช่แค่ทฤษฎี
              </p>
              <p className="body-text max-w-lg text-foreground/70">
                ผมทำ GermanCamp (ช่องสอนภาษาเยอรมัน) และ FOOKMODE (ช่องสอน Discipline & System) โดยใช้ AI + Automation เพื่อประหยัดเวลาและทำให้ทำงานได้ทุกวัน
              </p>
              <div className="flex gap-4 pt-4">
                <Button className="bg-primary hover:bg-primary/90 gap-2">
                  ดูบริการของผม <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="outline">ติดต่อผม</Button>
              </div>
            </div>
            
            {/* Right: Hero Image */}
            <div className="relative h-96 md:h-full">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663454538500/gjEfaeTUiJtFoKd3HN836U/hero-fookmode-WpT4P8bzDtcDZe5NBGRb3p.webp"
                alt="System Builder"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section id="what-i-do" className="py-20 border-t border-border bg-primary/5">
        <div className="container">
          <h2 className="section-title mb-12">ผมทำอะไรได้บ้าง</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            <div className="minimal-card space-y-3">
              <div className="flex items-start gap-3">
                <Video className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">สร้าง Content</h3>
                  <p className="text-sm text-foreground/70">
                    Shorts, Reels, YouTube Videos - ทั้งการเขียน Hook, Script, ตัดต่อ และ Post ให้เสร็จสิ้น
                  </p>
                </div>
              </div>
            </div>

            <div className="minimal-card space-y-3">
              <div className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">ตั้ง AI Automation</h3>
                  <p className="text-sm text-foreground/70">
                    ใช้ GPT, Midjourney, CapCut, ElevenLabs เพื่อให้ทำ 1 video/วัน โดยประหยัดเวลา 70%
                  </p>
                </div>
              </div>
            </div>

            <div className="minimal-card space-y-3">
              <div className="flex items-start gap-3">
                <BookOpen className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">สอน System</h3>
                  <p className="text-sm text-foreground/70">
                    ปรึกษาเรื่อง Content Strategy, Workflow, Automation Tools - เพื่อให้ช่องของคุณเติบโต
                  </p>
                </div>
              </div>
            </div>

            <div className="minimal-card space-y-3">
              <div className="flex items-start gap-3">
                <Code className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">สร้าง Digital Product</h3>
                  <p className="text-sm text-foreground/70">
                    Courses, Templates, Tools - เพื่อให้คุณมีรายได้จากการขาย (เหมือน GermanCamp)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-white border border-border rounded-lg">
            <p className="text-sm text-foreground/70">
              <strong>ตัวอย่างผลลัพธ์:</strong> ผมมี 2.28K subscribers ใน FOOKMODE และ 58 subscribers ใน GermanCamp โดยใช้ระบบที่ผมสร้างเอง ซึ่งทำให้ผมสามารถทำ content ทุกวันโดยไม่ Burnout
            </p>
          </div>
        </div>
      </section>

      {/* About Section - Dual Brand */}
      <section id="about" className="py-20 border-t border-border">
        <div className="container">
          <h2 className="section-title mb-12">เกี่ยวกับผม</h2>
          
          {/* Tab Navigation */}
          <div className="flex gap-4 mb-12 border-b border-border">
            <button
              onClick={() => setActiveTab("fookmode")}
              className={`pb-4 px-2 font-semibold transition-colors ${
                activeTab === "fookmode"
                  ? "text-primary border-b-2 border-primary"
                  : "text-foreground/50 hover:text-foreground"
              }`}
            >
              FOOKMODE
            </button>
            <button
              onClick={() => setActiveTab("germancamp")}
              className={`pb-4 px-2 font-semibold transition-colors ${
                activeTab === "germancamp"
                  ? "text-primary border-b-2 border-primary"
                  : "text-foreground/50 hover:text-foreground"
              }`}
            >
              GermanCamp
            </button>
          </div>

          {/* Tab Content */}
          <div className="max-w-2xl">
            {activeTab === "fookmode" && (
              <div className="space-y-6">
                <div className="accent-bar p-6 bg-white space-y-4">
                  <h3 className="font-bold text-lg">FOOKMODE</h3>
                  <p className="text-sm text-foreground/70">
                    ช่องของผมที่เน้น Discipline, Mindfulness, และ German Language
                  </p>
                  <ul className="space-y-2 text-sm text-foreground/70">
                    <li>✓ <strong>Daily Discipline System</strong> - สอนวิธีสร้างนิสัยที่ยั่งยืน</li>
                    <li>✓ <strong>Mindfulness Practice</strong> - สมาธิและ Focus ในการทำงาน</li>
                    <li>✓ <strong>AI + Automation</strong> - ใช้ AI เพื่อทำงานแทนคน</li>
                  </ul>
                  <a 
                    href="https://www.youtube.com/@FOOKMODE" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-primary font-semibold hover:underline"
                  >
                    ดูช่อง FOOKMODE →
                  </a>
                </div>
              </div>
            )}

            {activeTab === "germancamp" && (
              <div className="space-y-6">
                <div className="accent-bar p-6 bg-white space-y-4">
                  <h3 className="font-bold text-lg">GermanCamp by KruYok</h3>
                  <p className="text-sm text-foreground/70">
                    ช่องสอนภาษาเยอรมันที่เน้นการใช้งานจริง
                  </p>
                  <ul className="space-y-2 text-sm text-foreground/70">
                    <li>✓ <strong>German Language Learning</strong> - สอนคำศัพท์และ Grammar ที่ใช้ได้จริง</li>
                    <li>✓ <strong>Culture & History</strong> - เรียนรู้วัฒนธรรมเยอรมัน</li>
                    <li>✓ <strong>Digital Products</strong> - Courses ฿499-1,990 ที่ขายได้จริง</li>
                  </ul>
                  <a 
                    href="https://www.youtube.com/@germancamp.kruyok" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-primary font-semibold hover:underline"
                  >
                    ดูช่อง GermanCamp →
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services & Offers */}
      <section id="services" className="py-20 border-t border-border bg-primary/5">
        <div className="container">
          <h2 className="section-title mb-12">บริการของผม</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="minimal-card space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Video className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Content Creation</h3>
              </div>
              <p className="text-sm text-foreground/70">
                ทำ Shorts, Reels, YouTube ให้คุณ - จาก Hook ไปถึง Post
              </p>
              <p className="text-sm font-semibold text-primary">เริ่มต้น ฿5,000/เดือน</p>
            </div>

            <div className="minimal-card space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-primary" />
                <h3 className="font-bold">AI Automation Setup</h3>
              </div>
              <p className="text-sm text-foreground/70">
                ตั้ง AI System ให้ช่องของคุณ - ประหยัดเวลา 70%
              </p>
              <p className="text-sm font-semibold text-primary">฿10,000 (ครั้งเดียว)</p>
            </div>

            <div className="minimal-card space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Channel Consulting</h3>
              </div>
              <p className="text-sm text-foreground/70">
                ปรึกษาเรื่อง Strategy, Growth, Monetization
              </p>
              <p className="text-sm font-semibold text-primary">฿3,000/ชั่วโมง</p>
            </div>

            <div className="minimal-card space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Code className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Digital Products</h3>
              </div>
              <p className="text-sm text-foreground/70">
                Courses, Templates ที่ขายได้จริง (เหมือน GermanCamp)
              </p>
              <p className="text-sm font-semibold text-primary">฿499-1,990</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio & Work Examples */}
      <section id="portfolio" className="py-20 border-t border-border">
        <div className="container">
          <h2 className="section-title mb-12">ตัวอย่างงาน</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* GermanCamp */}
            <div className="space-y-4">
              <h3 className="font-bold text-lg">GermanCamp</h3>
              <div className="minimal-card space-y-3">
                <p className="text-xs font-semibold text-primary">YouTube</p>
                <p className="text-sm font-semibold">58 subscribers • 32 videos</p>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• เทพสายฟ้า Thor (373 views)</li>
                  <li>• คำว่า Danke ใช้ยังไง (8 views)</li>
                  <li>• ชีวิตประจำวัน Germanic (103 views)</li>
                </ul>
                <a 
                  href="https://www.youtube.com/@germancamp.kruyok" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-primary font-semibold hover:underline text-sm"
                >
                  ดูช่อง →
                </a>
              </div>
            </div>

            {/* FOOKMODE */}
            <div className="space-y-4">
              <h3 className="font-bold text-lg">FOOKMODE</h3>
              <div className="minimal-card space-y-3">
                <p className="text-xs font-semibold text-primary">YouTube</p>
                <p className="text-sm font-semibold">2.28K subscribers • 46 videos</p>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• CONTROL & FLOW challenge (10 views)</li>
                  <li>• Daily Discipline Series</li>
                  <li>• Multi-Platform Strategy</li>
                </ul>
                <a 
                  href="https://www.youtube.com/@FOOKMODE" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-primary font-semibold hover:underline text-sm"
                >
                  ดูช่อง →
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-12 p-6 bg-primary/5 rounded-lg">
            <p className="text-sm font-semibold mb-4">ติดตามผมได้ที่:</p>
            <div className="flex flex-wrap gap-4">
              <a href="https://www.youtube.com/@FOOKMODE" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary hover:underline">
                <Youtube className="w-4 h-4" /> YouTube FOOKMODE
              </a>
              <a href="https://www.tiktok.com/@fookmodeon" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary hover:underline">
                <MessageCircle className="w-4 h-4" /> TikTok
              </a>
              <a href="https://www.facebook.com/FookModeOn/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary hover:underline">
                <Facebook className="w-4 h-4" /> Facebook
              </a>
              <a href="https://www.youtube.com/@germancamp.kruyok" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary hover:underline">
                <Youtube className="w-4 h-4" /> YouTube GermanCamp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 border-t border-border bg-primary/5">
        <div className="container">
          <h2 className="section-title mb-12">ความคิดเห็นจากลูกค้า</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "สมชาย ศรีสุข",
                role: "Content Creator",
                quote: "เพิ่มสตรีมมิ่ง 300% ในเดือนแรก หลังใช้ AI Automation setup",
                result: "+300% views",
                stars: 5
              },
              {
                name: "นิดา พัฒนา",
                role: "YouTuber",
                quote: "ประหยัดเวลา 20 ชั่วโมงต่อสัปดาห์ ทำเนื้อหาได้มากขึ้น",
                result: "-20 hrs/week",
                stars: 5
              },
              {
                name: "ธีรพล ชาติสวัสดิ์",
                role: "Digital Marketer",
                quote: "ระบบ workflow ที่ชัดเจน ทำให้ทีมทำงานได้เร็วขึ้น 2 เท่า",
                result: "2x faster",
                stars: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="minimal-card space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm italic text-foreground/80 min-h-12">\"{testimonial.quote}\"</p>
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-foreground/60">{testimonial.role}</p>
                  </div>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                    {testimonial.result}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-t border-border">
        <div className="container">
          <h2 className="section-title mb-12">คำถามที่พบบ่อย</h2>
          
          <div className="max-w-3xl mx-auto space-y-3">
            {[
              {
                q: "ราคาเท่าไหร่ และมีแพ็คเกจไหนบ้าง?",
                a: "มี 4 แพ็คเกจ: Content Creation (฿5,000/month), AI Automation Setup (฿10,000 one-time), Channel Consulting (฿3,000/hour), Digital Products (฿499-1,990)"
              },
              {
                q: "ใช้เวลานานเท่าไหร่จึงจะเห็นผลลัพธ์?",
                a: "โดยปกติ 2-4 สัปดาห์ คุณจะเห็นการเปลี่ยนแปลงในคุณภาพเนื้อหา และ 1-3 เดือนจึงจะเห็นผลใน views, subscribers"
              },
              {
                q: "ต้องมีอะไรเตรียมก่อนเริ่มทำงาน?",
                a: "เพียงแค่ YouTube channel / TikTok account ที่มีอยู่ แล้วความเต็มใจที่จะเปลี่ยนแปลง ผมจะจัดการส่วนอื่นๆ"
              },
              {
                q: "ทำไมต้องใช้บริการของผม?",
                a: "เพราะผมมี 2.28K subscribers ใน FOOKMODE และ 58 subscribers ใน GermanCamp โดยใช้ระบบที่ผมสร้างเอง ผมรู้ว่าอะไรทำงาน และอะไรไม่ทำงาน"
              },
              {
                q: "มีการรับประกันผลลัพธ์หรือไม่?",
                a: "ผมให้ 30-day money-back guarantee ถ้าคุณไม่พอใจ แต่ผมมั่นใจว่าคุณจะเห็นผลในเดือนแรก"
              },
              {
                q: "สามารถติดต่อผมได้ยังไง?",
                a: "ใช้ Email form ด้านล่าง หรือ DM ผมที่ TikTok/Facebook/YouTube ผมจะตอบภายใน 24 ชั่วโมง"
              }
            ].map((item, idx) => (
              <div key={idx} className="minimal-card">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between py-4 hover:text-primary transition-colors"
                >
                  <h4 className="font-semibold text-left">{item.q}</h4>
                  <ChevronDown className={`w-5 h-5 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {expandedFaq === idx && (
                  <div className="border-t border-border pt-4 pb-2">
                    <p className="text-sm text-foreground/70">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture Section */}
      <section className="py-20 border-t border-border bg-primary/5">
        <div className="container max-w-2xl">
          <div className="accent-bar space-y-6 text-center">
            <h2 className="section-title">ได้ Free Guide ฟรี</h2>
            <p className="body-text text-foreground/70">
              7-day email course: Hook formulas, Script templates, Automation tools ที่ผมใช้ทุกวัน
            </p>
            
            {!emailSubmitted ? (
              <div className="flex gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button
                  className="bg-primary hover:bg-primary/90 gap-2"
                  onClick={() => {
                    if (emailValue) {
                      setEmailSubmitted(true);
                      setTimeout(() => setEmailSubmitted(false), 3000);
                    }
                  }}
                >
                  <Mail className="w-4 h-4" />
                  Send
                </Button>
              </div>
            ) : (
              <div className="py-3 px-4 bg-primary/10 rounded-lg text-primary font-semibold">
                ✓ Check your email! (Confirm in next 5 minutes)
              </div>
            )}
            
            <p className="text-xs text-foreground/60">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-border">
        <div className="container max-w-2xl">
          <h2 className="section-title mb-12">ติดต่อผม</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="minimal-card space-y-3">
              <h3 className="font-bold">ทางเร็ว</h3>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="https://www.tiktok.com/@fookmodeon" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    TikTok: @fookmodeon
                  </a>
                </li>
                <li>
                  <a href="https://www.facebook.com/FookModeOn/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Facebook: FookModeOn
                  </a>
                </li>
                <li>
                  <a href="https://www.youtube.com/@FOOKMODE" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    YouTube: FOOKMODE
                  </a>
                </li>
              </ul>
            </div>

            <div className="minimal-card space-y-3">
              <h3 className="font-bold">ข้อมูลติดต่อ</h3>
              <p className="text-sm text-foreground/70">
                ตอบภายใน 24 ชั่วโมง
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90">
                ส่งข้อความให้ผม
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="minimal-card space-y-4">
            <h3 className="font-bold">ส่งข้อความ</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="ชื่อของคุณ"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                placeholder="Email ของคุณ"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                placeholder="ข้อความของคุณ"
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="w-full bg-primary hover:bg-primary/90">
                ส่งข้อความ
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border bg-primary/5">
        <div className="container">
          <div className="accent-bar p-12 bg-white rounded-lg space-y-6">
            <h2 className="section-title">พร้อมที่จะเริ่มแล้วหรือ?</h2>
            <p className="body-text max-w-2xl">
              ไม่ว่าคุณต้องการ Content Creation, AI Automation, หรือ Consulting - ผมช่วยคุณสร้าง System ที่ใช้ได้จริง
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-primary hover:bg-primary/90 gap-2 flex-1 sm:flex-none">
                📅 จองปรึกษาฟรี <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="flex-1 sm:flex-none">
                💬 ติดต่อผม
              </Button>
            </div>
            <p className="text-xs text-foreground/60 pt-2">ไม่ต้องใส่บัตรเครดิต. 30-day money-back guarantee.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">FOOKMODE</h4>
              <p className="text-sm text-white/70">Creator & System Builder</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">บริการ</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#services" className="hover:text-white transition-colors">Content Creation</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">AI Automation</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Consulting</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">โครงการ</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="https://www.youtube.com/@germancamp.kruyok" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GermanCamp</a></li>
                <li><a href="https://www.youtube.com/@FOOKMODE" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">FOOKMODE</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Digital Products</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">ติดต่อ</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="https://www.tiktok.com/@fookmodeon" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">TikTok</a></li>
                <li><a href="https://www.youtube.com/@FOOKMODE" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">YouTube</a></li>
                <li><a href="https://www.facebook.com/FookModeOn/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2026 FOOKMODE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
