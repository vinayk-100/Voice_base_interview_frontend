import { FileText, Search } from "lucide-react";

function View() {

  return (

    <div className="page-container">

      <div className="page-heading">

        <div>
          <h2>View Documents</h2>
          <p>Manage and explore your knowledge base.</p>
        </div>

      </div>

      <div className="document-section">

        <div className="document-search">

          <Search size={19} />

          <input
            type="text"
            placeholder="Search documents..."
          />

        </div>

        <div className="empty-state">

          <div className="empty-icon">
            <FileText size={32} />
          </div>

          <h4>No Documents Found</h4>

          <p>
            Your knowledge base is currently empty.
            Documents will appear here once uploaded.
          </p>

        </div>

      </div>

    </div>

  );

}

export default View;