# Automated News Digest Generator

A Node.js command-line application that automates the process of creating a news summary. It fetches the latest headlines from five distinct news categories using a public API, intelligently removes duplicate articles, and assembles a clean, readable HTML daily digest using the Singleton and Builder design patterns.

## Setup

1. Make sure you have Node.js installed.
2. Install the project dependencies:
```bash
npm install
```

## Configuration

1. Copy the example configuration file to create your own configuration:
```bash
cp config.json.example config.json
```
2. Open `config.json` and replace `"YOUR_API_KEY_HERE"` with your actual API key from [GNews](https://gnews.io/) or your preferred provider. Ensure the structure matches the schema.

## Running the Application

To fetch news, process the data, and generate the HTML digest, run:
```bash
npm start
```
The output will be saved in the location specified by the `outputFile` configuration in `config.json` (default: `output/digest.html`).

## Running Tests

To run the automated test suite (which includes checking the Singleton, deduplication, HTML Builder, and mocked main logic):
```bash
npm test
```
