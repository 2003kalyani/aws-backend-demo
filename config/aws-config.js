const AWS = require("aws-sdk");

AWS.config.update({ 
    accessKeyId: "AKIASW57EVBRVNHWVF7I",
    secretAccessKey: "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",
    region: "ap-south-1"});

const s3 = new AWS.S3();
const S3_BUCKET = "bucketgit-with-kalyani";

module.exports = {s3, S3_BUCKET};