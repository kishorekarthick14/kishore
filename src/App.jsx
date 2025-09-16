// // App.jsx
// import React from "react";
// import { Layout, Menu, Button, Card, Timeline, Form, Input } from "antd";
// import { motion } from "framer-motion";
// import 'antd/dist/reset.css';
// import './index.css';

// const { Header, Content, Footer } = Layout;

// function App() {
//   return (
//     <Layout className="min-h-screen bg-gray-50">
//       <Header className="bg-blue-700 text-white fixed w-full z-10 shadow-md">
//         <div className="container mx-auto flex justify-between items-center h-16">
//           <div className="text-2xl font-bold">Kishore Kumar K</div>
//           <Menu mode="horizontal" theme="dark" className="bg-blue-700 border-none">
//             <Menu.Item key="home"><a href="#home">Home</a></Menu.Item>
//             <Menu.Item key="about"><a href="#about">About</a></Menu.Item>
//             <Menu.Item key="skills"><a href="#skills">Skills</a></Menu.Item>
//             <Menu.Item key="experience"><a href="#experience">Experience</a></Menu.Item>
//             <Menu.Item key="projects"><a href="#projects">Projects</a></Menu.Item>
//             <Menu.Item key="education"><a href="#education">Education</a></Menu.Item>
//             <Menu.Item key="contact"><a href="#contact">Contact</a></Menu.Item>
//           </Menu>
//         </div>
//       </Header>

//       <Content className="pt-20">
//         {/* Home Section with parallax */}
//         <section id="home" className="relative h-screen flex items-center justify-center text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white overflow-hidden">
//           <motion.div
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1 }}
//             className="z-10"
//           >
//             <h1 className="text-5xl font-extrabold mb-4">Kishore Kumar K</h1>
//             <p className="text-xl mb-6">IT Professional | Network, Linux & VoIP Expert</p>
//             <div className="space-x-4">
//               <Button type="primary" href="mailto:Kishorekarthick98847@gmail.com">Email</Button>
//               <Button href="tel:+919884764184">Call</Button>
//               <Button href="https://www.linkedin.com/in/kishore-kumar-k-829962215" target="_blank">LinkedIn</Button>
//             </div>
//           </motion.div>
//           <motion.div
//             className="absolute inset-0 bg-cover bg-center opacity-20"
//             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1604026742073-9c7acb7c2ab3?fit=crop&w=1600&q=80')" }}
//             initial={{ scale: 1 }}
//             animate={{ scale: 1.1 }}
//             transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
//           />
//         </section>

//         {/* About Section */}
//         <section id="about" className="container mx-auto py-16">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">About Me</motion.h2>
//           <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-lg space-y-3">
//             <p><strong>Date of Birth:</strong> 14-11-1999</p>
//             <p><strong>Father’s Name:</strong> Karthick M</p>
//             <p><strong>Marital Status:</strong> Single</p>
//             <p><strong>Languages:</strong> English (Fluent), Tamil (Fluent), Hindi (Conversational)</p>
//           </motion.div>
//         </section>

//         {/* Skills Section */}
//         <section id="skills" className="container mx-auto py-16 bg-gray-100">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Skills</motion.h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
//             {[{
//               title: "Networking & Security",
//               skills: ["LAN/WAN Troubleshooting", "TCP/IP, DNS, DHCP", "FortiGate Firewall", "Router & Switch Setup", "VPN"]
//             }, {
//               title: "Linux Administration",
//               skills: ["Red Hat, CentOS, Ubuntu", "Shell Scripting", "System Monitoring", "Patch Management", "Backup Solutions"]
//             }, {
//               title: "VoIP Systems",
//               skills: ["FreePBX, FreeSWITCH", "Asterisk Deployments", "SIP Trunks", "QoS Tuning"]
//             }, {
//               title: "Cloud & Virtualization",
//               skills: ["AWS EC2, S3, IAM", "Oracle VM", "VMware vSphere", "Resource Allocation", "Disaster Recovery"]
//             }, {
//               title: "Productivity Tools",
//               skills: ["MS Office", "MS Outlook", "CRM Systems Integration"]
//             }, {
//               title: "Other Tools",
//               skills: ["Wireshark", "Nmap", "Git", "Security Best Practices"]
//             }].map((group, index) => (
//               <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
//                 <Card title={group.title} className="hover:shadow-2xl transition-shadow">
//                   <ul className="list-disc list-inside">
//                     {group.skills.map((skill, i) => <li key={i}>{skill}</li>)}
//                   </ul>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* Experience Section */}
//         <section id="experience" className="container mx-auto py-16">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Work Experience</motion.h2>
//           <Timeline mode="left" items={[
//             {
//               label: "Mar 2022 – Present",
//               children: (
//                 <>
//                   <h3 className="font-semibold">Technical Support Engineer – Unifiedvoice Communication</h3>
//                   <ul className="list-disc list-inside text-gray-600">
//                     <li>Implemented and optimized VoIP systems, reducing downtime by 30%.</li>
//                     <li>Configured routers and firewalls to enhance network security.</li>
//                     <li>Resolved over 150 monthly issues with 95% SLA compliance.</li>
//                     <li>Streamlined CRM ticketing, improving efficiency by 25%.</li>
//                   </ul>
//                 </>
//               )
//             },
//             {
//               label: "Nov 2020 – Aug 2021",
//               children: (
//                 <>
//                   <h3 className="font-semibold">Shift Supervisor – More Retail Pvt Ltd</h3>
//                   <ul className="list-disc list-inside text-gray-600">
//                     <li>Led a 12-member team in inventory operations, increasing accuracy by 18%.</li>
//                     <li>Introduced workflow automation, reducing delays by 40%.</li>
//                   </ul>
//                 </>
//               )
//             }
//           ]} />
//         </section>

//         {/* Projects Section */}
//         <section id="projects" className="container mx-auto py-16 bg-white">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Projects</motion.h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//             {[{
//               title: "Enterprise VoIP Optimization",
//               desc: "Designed and deployed VoIP for 500+ users, improving call clarity and reducing latency by 35%."
//             }, {
//               title: "Network Security Enhancement",
//               desc: "Deployed FortiGate firewalls, blocking 95% of unauthorized access attempts."
//             }, {
//               title: "Virtualization Deployment",
//               desc: "Managed Oracle VM and VMware, ensuring fault tolerance and resource allocation."
//             }].map((proj, index) => (
//               <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
//                 <Card title={proj.title} className="hover:shadow-2xl transition-shadow">
//                   <p>{proj.desc}</p>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* Education Section */}
//         <section id="education" className="container mx-auto py-16 bg-gray-100">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Education</motion.h2>
//           <div className="max-w-xl mx-auto space-y-4">
//             {[
//               {
//                 title: "Bachelor of Engineering (B.E.) – Electronics & Communication Engineering",
//                 desc1: "Apollo Engineering College, Anna University – 2021",
//                 desc2: "72%"
//               },
//               {
//                 title: "Higher Secondary Certificate (HSC)",
//                 desc1: "Padma Subramaniam Bala Bhavan Matric Hr. Sec School, Chennai – 2017",
//                 desc2: "70%"
//               },
//               {
//                 title: "Secondary School Leaving Certificate (SSLC)",
//                 desc1: "Padma Subramaniam Bala Bhavan Matric Hr. Sec School, Chennai – 2015",
//                 desc2: "87%"
//               }
//             ].map((edu, index) => (
//               <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
//                 <Card title={edu.title} className="hover:shadow-2xl transition-shadow">
//                   <p>{edu.desc1}</p>
//                   <p>{edu.desc2}</p>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* Contact Section */}
//         <section id="contact" className="container mx-auto py-16 bg-white">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Contact</motion.h2>
//           <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="max-w-lg mx-auto text-center space-y-4">
//             <Button type="primary" size="large" href="mailto:Kishorekarthick98847@gmail.com">Email Me</Button>
//             <Button size="large" href="tel:+919884764184">Call Me</Button>
//             <Button size="large" href="https://www.linkedin.com/in/kishore-kumar-k-829962215" target="_blank">LinkedIn</Button>
//           </motion.div>
//           <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-lg mx-auto mt-8 space-y-4">
//             <Form className="space-y-4">
//               <Form.Item name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
//                 <Input placeholder="Your Name" />
//               </Form.Item>
//               <Form.Item name="email" rules={[{ required: true, message: 'Please enter your email' }]}>
//                 <Input placeholder="Your Email" />
//               </Form.Item>
//               <Form.Item name="message" rules={[{ required: true, message: 'Please enter a message' }]}>
//                 <Input.TextArea rows={4} placeholder="Your Message" />
//               </Form.Item>
//               <Form.Item>
//                 <Button type="primary" htmlType="submit">Send Message</Button>
//               </Form.Item>
//             </Form>
//           </motion.div>
//         </section>
//       </Content>

//       <Footer className="text-center bg-blue-700 text-white py-4 shadow-inner">
//         © 2025 Kishore Kumar K. All rights reserved.
//       </Footer>
//     </Layout>
//   );
// }

// export default App;


// App.jsx
import React from "react";
import { Layout, Menu, Button, Card, Timeline, Form, Input } from "antd";
import { motion } from "framer-motion";
import 'antd/dist/reset.css';
import './index.css';

const { Header, Content, Footer } = Layout;

function App() {
  return (
    <Layout className="min-h-screen bg-gray-50 relative">
      {/* Abstract Background Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-tr from-blue-400 via-purple-500 to-indigo-600 rounded-full opacity-20 blur-3xl"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 30, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-300 via-red-400 to-yellow-300 rounded-full opacity-20 blur-2xl"
          animate={{ scale: [1, 0.9, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
        />
      </div>

      {/* Header */}
      <Header className="bg-blue-700 text-white fixed w-full z-20 shadow-md">
        <div className="container mx-auto flex justify-between items-center h-16">
          <div className="text-2xl font-bold">Kishore Kumar K</div>
          <Menu mode="horizontal" theme="dark" className="bg-blue-700 border-none">
            <Menu.Item key="home"><a href="#home">Home</a></Menu.Item>
            <Menu.Item key="about"><a href="#about">About</a></Menu.Item>
            <Menu.Item key="skills"><a href="#skills">Skills</a></Menu.Item>
            <Menu.Item key="experience"><a href="#experience">Experience</a></Menu.Item>
            <Menu.Item key="projects"><a href="#projects">Projects</a></Menu.Item>
            <Menu.Item key="education"><a href="#education">Education</a></Menu.Item>
            <Menu.Item key="contact"><a href="#contact">Contact</a></Menu.Item>
          </Menu>
        </div>
      </Header>

      {/* Content */}
      <Content className="pt-20">
        {/* Home Section */}
        <section id="home" className="relative h-screen flex items-center justify-center text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="z-10"
          >
            <h1 className="text-5xl font-extrabold mb-4">Kishore Kumar K</h1>
            <p className="text-xl mb-6">IT Professional | Network, Linux & VoIP Expert</p>
            <div className="space-x-4">
              <Button type="primary" href="mailto:Kishorekarthick98847@gmail.com">Email</Button>
              <Button href="tel:+919884764184">Call</Button>
              <Button href="https://www.linkedin.com/in/kishore-kumar-k-829962215" target="_blank">LinkedIn</Button>
            </div>
          </motion.div>

          <motion.div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1604026742073-9c7acb7c2ab3?fit=crop&w=1600&q=80')" }}
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
          />

          <motion.div
            className="absolute top-10 left-10 w-40 h-40 bg-purple-500 rounded-full opacity-30 blur-3xl"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity }}
          />

          <motion.div
            className="absolute bottom-20 right-20 w-60 h-60 bg-gradient-to-br from-pink-400 via-red-500 to-yellow-500 rounded-3xl opacity-40 blur-xl"
            animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
            transition={{ duration: 15, repeat: Infinity, repeatType: "mirror" }}
          />
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto py-16">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">About Me</motion.h2>
          <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-lg space-y-3">
            <p><strong>Date of Birth:</strong> 14-11-1999</p>
            <p><strong>Father’s Name:</strong> Karthick M</p>
            <p><strong>Marital Status:</strong> Single</p>
            <p><strong>Languages:</strong> English (Fluent), Tamil (Fluent), Hindi (Conversational)</p>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="container mx-auto py-16 bg-gray-100">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Skills</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Networking & Security", skills: ["LAN/WAN Troubleshooting", "TCP/IP, DNS, DHCP", "FortiGate Firewall", "Router & Switch Setup", "VPN"] },
              { title: "Linux Administration", skills: ["Red Hat, CentOS, Ubuntu", "Shell Scripting", "System Monitoring", "Patch Management", "Backup Solutions"] },
              { title: "VoIP Systems", skills: ["FreePBX, FreeSWITCH", "Asterisk Deployments", "SIP Trunks", "QoS Tuning"] },
              { title: "Cloud & Virtualization", skills: ["AWS EC2, S3, IAM", "Oracle VM", "VMware vSphere", "Resource Allocation", "Disaster Recovery"] },
              { title: "Productivity Tools", skills: ["MS Office", "MS Outlook", "CRM Systems Integration"] },
              { title: "Other Tools", skills: ["Wireshark", "Nmap", "Git", "Security Best Practices"] }
            ].map((group, index) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
                <Card title={group.title} className="hover:shadow-2xl transition-shadow">
                  <ul className="list-disc list-inside">
                    {group.skills.map((skill, i) => <li key={i}>{skill}</li>)}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="container mx-auto py-16">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Work Experience</motion.h2>
          <Timeline mode="left" items={[
            {
              label: "Mar 2022 – Present",
              children: (
                <>
                  <h3 className="font-semibold">Technical Support Engineer – Unifiedvoice Communication</h3>
                  <ul className="list-disc list-inside text-gray-600">
                    <li>Implemented and optimized VoIP systems, reducing downtime by 30%.</li>
                    <li>Configured routers and firewalls to enhance network security.</li>
                    <li>Resolved over 150 monthly issues with 95% SLA compliance.</li>
                    <li>Streamlined CRM ticketing, improving efficiency by 25%.</li>
                  </ul>
                </>
              )
            },
            {
              label: "Nov 2020 – Aug 2021",
              children: (
                <>
                  <h3 className="font-semibold">Shift Supervisor – More Retail Pvt Ltd</h3>
                  <ul className="list-disc list-inside text-gray-600">
                    <li>Led a 12-member team in inventory operations, increasing accuracy by 18%.</li>
                    <li>Introduced workflow automation, reducing delays by 40%.</li>
                  </ul>
                </>
              )
            }
          ]} />
        </section>

        {/* Projects Section */}
        <section id="projects" className="container mx-auto py-16 bg-white">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Projects</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: "Enterprise VoIP Optimization",
                desc: "Designed and deployed VoIP for 500+ users, improving call clarity and reducing latency by 35%.",
                img: "https://images.unsplash.com/photo-1581090700227-f1c85fb1f10f?fit=crop&w=600&q=80"
              },
              {
                title: "Network Security Enhancement",
                desc: "Deployed FortiGate firewalls, blocking 95% of unauthorized access attempts.",
                img: "https://images.unsplash.com/photo-1581091870622-cf42f317c3b1?fit=crop&w=600&q=80"
              },
              {
                title: "Virtualization Deployment",
                desc: "Managed Oracle VM and VMware, ensuring fault tolerance and resource allocation.",
                img: "https://images.unsplash.com/photo-1556155092-8707de31f9c4?fit=crop&w=600&q=80"
              }
            ].map((proj, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Card
                  title={proj.title}
                  hoverable
                  cover={<img alt={proj.title} src={proj.img} className="h-48 object-cover"/>}
                  className="hover:shadow-2xl transition-shadow"
                >
                  <p>{proj.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="container mx-auto py-16 bg-gray-100">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Education</motion.h2>
          <div className="max-w-xl mx-auto space-y-4">
            {[
              {
                title: "Bachelor of Engineering (B.E.) – Electronics & Communication Engineering",
                desc1: "Apollo Engineering College, Anna University – 2021",
                desc2: "72%"
              },
              {
                title: "Higher Secondary Certificate (HSC)",
                desc1: "Padma Subramaniam Bala Bhavan Matric Hr. Sec School, Chennai – 2017",
                desc2: "70%"
              },
              {
                title: "Secondary School Leaving Certificate (SSLC)",
                desc1: "Padma Subramaniam Bala Bhavan Matric Hr. Sec School, Chennai – 2015",
                desc2: "87%"
              }
            ].map((edu, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Card title={edu.title} className="hover:shadow-2xl transition-shadow">
                  <p>{edu.desc1}</p>
                  <p>{edu.desc2}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container mx-auto py-16 bg-white">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl font-bold mb-8 text-center">Contact</motion.h2>
          <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="max-w-lg mx-auto text-center space-y-4">
            <Button type="primary" size="large" href="mailto:Kishorekarthick98847@gmail.com">Email Me</Button>
            <Button size="large" href="tel:+919884764184">Call Me</Button>
            <Button size="large" href="https://www.linkedin.com/in/kishore-kumar-k-829962215" target="_blank">LinkedIn</Button>
          </motion.div>
          <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-lg mx-auto mt-8 space-y-4">
            <Form className="space-y-4">
              <Form.Item name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
                <Input placeholder="Your Name" />
              </Form.Item>
              <Form.Item name="email" rules={[{ required: true, message: 'Please enter your email' }]}>
                <Input placeholder="Your Email" />
              </Form.Item>
              <Form.Item name="message" rules={[{ required: true, message: 'Please enter a message' }]}>
                <Input.TextArea rows={4} placeholder="Your Message" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit">Send Message</Button>
              </Form.Item>
            </Form>
          </motion.div>
        </section>
      </Content>

      {/* Footer */}
      <Footer className="text-center bg-blue-700 text-white py-4 shadow-inner">
        © 2025 Kishore1 Kumar  K. All rights reserved.
      </Footer>
    </Layout>
  );
}

export default App;
