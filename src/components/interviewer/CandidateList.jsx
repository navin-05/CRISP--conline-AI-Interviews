import { useState, useMemo } from 'react';
import { Card, Input, Select, Table, Tag, Button, Empty } from 'antd';
import { Search, SortAsc, SortDesc, Eye, Trophy, Clock } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCandidate, setSearchQuery, setSortBy, setSortOrder } from '../../store/interviewerSlice';

const { Option } = Select;

const CandidateList = ({ onViewDetails }) => {
  const dispatch = useDispatch();
  const { candidates, searchQuery, sortBy, sortOrder } = useSelector((state) => state.interviewer);
  const roomCandidates = useSelector((state) => {
    const currentRoom = state.room.currentRoom;
    if (!currentRoom || !state.room.rooms[currentRoom]) return [];
    return state.room.rooms[currentRoom].candidates || [];
  });

  // Merge candidates from interviewer state with room candidates
  const allCandidates = useMemo(() => {
    const candidateMap = new Map();
    
    // Add candidates from interviewer state
    candidates.forEach(c => {
      candidateMap.set(c.profile.id, c);
    });
    
    // Add/update with room candidates
    roomCandidates.forEach(c => {
      if (!candidateMap.has(c.profile?.id)) {
        candidateMap.set(c.profile.id, c);
      }
    });
    
    return Array.from(candidateMap.values());
  }, [candidates, roomCandidates]);

  // Filter and sort candidates
  const filteredCandidates = useMemo(() => {
    let filtered = allCandidates.filter((candidate) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        candidate.profile?.name?.toLowerCase().includes(searchLower) ||
        candidate.profile?.email?.toLowerCase().includes(searchLower) ||
        candidate.profile?.phone?.includes(searchQuery)
      );
    });

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'score') {
        comparison = (b.totalScore || 0) - (a.totalScore || 0);
      } else if (sortBy === 'name') {
        comparison = (a.profile?.name || '').localeCompare(b.profile?.name || '');
      } else if (sortBy === 'date') {
        comparison = new Date(b.startTime || 0) - new Date(a.startTime || 0);
      }

      return sortOrder === 'asc' ? -comparison : comparison;
    });

    return filtered;
  }, [allCandidates, searchQuery, sortBy, sortOrder]);

  const handleViewCandidate = (candidate) => {
    dispatch(selectCandidate(candidate.profile.id));
    onViewDetails(candidate);
  };

  const getStatusTag = (status) => {
    const statusConfig = {
      completed: { color: 'success', text: 'Completed' },
      in_progress: { color: 'processing', text: 'In Progress' },
      paused: { color: 'warning', text: 'Paused' },
      not_started: { color: 'default', text: 'Not Started' }
    };
    
    const config = statusConfig[status] || statusConfig.not_started;
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const columns = [
    {
      title: 'Rank',
      key: 'rank',
      width: 70,
      render: (_, __, index) => (
        <div className="flex items-center gap-2">
          {index < 3 && <Trophy className={`w-4 h-4 ${index === 0 ? 'text-yellow-500' : index === 1 ? 'text-gray-400' : 'text-orange-600'}`} />}
          <span className="font-semibold">{index + 1}</span>
        </div>
      ),
    },
    {
      title: 'Candidate',
      key: 'candidate',
      render: (candidate) => (
        <div>
          <div className="font-semibold text-gray-800">{candidate.profile?.name || 'N/A'}</div>
          <div className="text-xs text-gray-500">{candidate.profile?.email || 'N/A'}</div>
        </div>
      ),
    },
    {
      title: 'Score',
      key: 'score',
      width: 120,
      render: (candidate) => {
        const maxScore = (candidate.questions?.length || 6) * 10;
        const score = candidate.totalScore || 0;
        const percentage = maxScore > 0 ? ((score / maxScore) * 100).toFixed(0) : 0;
        
        return (
          <div className="text-center">
            <div className="text-xl font-bold text-primary-600">{score}</div>
            <div className="text-xs text-gray-500">{percentage}%</div>
          </div>
        );
      },
    },
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (candidate) => getStatusTag(candidate.interviewStatus),
    },
    {
      title: 'Questions',
      key: 'questions',
      width: 100,
      render: (candidate) => (
        <div className="text-center">
          <span className="font-semibold">{candidate.questions?.length || 0}</span>
          <span className="text-gray-500"> / 6</span>
        </div>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 100,
      render: (candidate) => (
        <Button
          type="primary"
          size="small"
          icon={<Eye className="w-4 h-4" />}
          onClick={() => handleViewCandidate(candidate)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <Card className="shadow-lg">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Candidates</h3>
          <Tag color="blue" className="text-sm">
            {filteredCandidates.length} Total
          </Tag>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            placeholder="Search by name, email, or phone"
            prefix={<Search className="w-4 h-4 text-gray-400" />}
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            allowClear
          />
          
          <Select
            value={sortBy}
            onChange={(value) => dispatch(setSortBy(value))}
            className="w-full"
          >
            <Option value="score">Sort by Score</Option>
            <Option value="name">Sort by Name</Option>
            <Option value="date">Sort by Date</Option>
          </Select>

          <Select
            value={sortOrder}
            onChange={(value) => dispatch(setSortOrder(value))}
            className="w-full"
          >
            <Option value="desc">
              <div className="flex items-center gap-2">
                <SortDesc className="w-4 h-4" />
                Descending
              </div>
            </Option>
            <Option value="asc">
              <div className="flex items-center gap-2">
                <SortAsc className="w-4 h-4" />
                Ascending
              </div>
            </Option>
          </Select>
        </div>
      </div>

      {/* Table */}
      {filteredCandidates.length > 0 ? (
        <Table
          dataSource={filteredCandidates}
          columns={columns}
          rowKey={(record) => record.profile?.id || Math.random()}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} candidates`,
          }}
        />
      ) : (
        <Empty
          description={
            searchQuery
              ? 'No candidates found matching your search'
              : 'No candidates yet. Waiting for candidates to join...'
          }
        />
      )}
    </Card>
  );
};

export default CandidateList;
