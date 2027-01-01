import {
  FileText,
  Database,
  MessageSquare,
  Mic,
  ArrowUpRight,
  Activity
} from "lucide-react";

function Home() {

  const stats = [
    {
      title: "Total Documents",
      value: "0",
      icon: FileText,
      color: "blue"
    },
    {
      title: "Knowledge Chunks",
      value: "0",
      icon: Database,
      color: "purple"
    },
    {
      title: "Total Queries",
      value: "0",
      icon: MessageSquare,
      color: "green"
    }
  ];

  return (

    <div className="page-container">

      {/* Page Heading */}
      <div className="page-heading">

        <div>
          <h2>Dashboard</h2>
          <p>Welcome back! Here's your AI system overview.</p>
        </div>

        <span className="date-label">
          <Activity size={15} />
          System Overview
        </span>

      </div>


      {/* Statistics */}
      <div className="row g-4 mb-4">

        {stats.map((item, index) => {

          const Icon = item.icon;

          return (

            <div className="col-md-4" key={index}>

              <div className="stat-card">

                <div className={`stat-icon ${item.color}`}>
                  <Icon size={23} />
                </div>

                <div>
                  <p>{item.title}</p>
                  <h3>{item.value}</h3>
                </div>

                <ArrowUpRight className="stat-arrow" size={19} />

              </div>

            </div>

          );

        })}

      </div>


      {/* Voice Assistant Section */}
      <div className="voice-card">

        <div className="voice-card-content">

          <div className="voice-icon">
            <Mic size={28} />
          </div>

          <h3>Talk with your Knowledge Base</h3>

          <p>
            Ask questions using your voice and get intelligent
            answers from your uploaded documents.
          </p>

          <button className="btn voice-button" disabled>
            <Mic size={18} />
            Voice Assistant Coming Soon
          </button>

        </div>

      </div>

    </div>

  );
}

export default Home;