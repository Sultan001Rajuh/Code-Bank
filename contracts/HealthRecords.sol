
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Health Records Storage
contract HealthRecords {
    struct Record {
        string data;
        uint256 timestamp;
        address provider;
    }

    mapping(address => Record[]) private records;

    event RecordAdded(address patient, address provider);

    function addRecord(address patient, string memory data) public {
        records[patient].push(Record(data, block.timestamp, msg.sender));
        emit RecordAdded(patient, msg.sender);
    }

    function getRecords(address patient) public view returns (Record[] memory) {
        return records[patient];
    }
}
