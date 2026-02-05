import React, { Fragment, useMemo, useState } from 'react';
import Helmet from 'react-helmet';
import {
  Col,
  ControlLabel,
  FormControl,
  FormGroup,
  Grid,
  Row,
  Table
} from '@freecodecamp/react-bootstrap';

import { Spacer } from '../components/helpers';

import './account-enrollment.css';

const salesforceAccounts = [
  {
    id: 'ACC-1001',
    name: 'Northwind Logistics',
    region: 'North America',
    industry: 'Logistics'
  },
  {
    id: 'ACC-1002',
    name: 'Bluejay Health',
    region: 'North America',
    industry: 'Healthcare'
  },
  {
    id: 'ACC-1003',
    name: 'Sakura Analytics',
    region: 'APAC',
    industry: 'SaaS'
  },
  {
    id: 'ACC-1004',
    name: 'Brightfield Retail',
    region: 'EMEA',
    industry: 'Retail'
  },
  {
    id: 'ACC-1005',
    name: 'Andes Energy',
    region: 'LATAM',
    industry: 'Energy'
  },
  {
    id: 'ACC-1006',
    name: 'Nimbus Education',
    region: 'North America',
    industry: 'Education'
  }
];

const salesforceOpportunities = [
  {
    id: 'OPP-2001',
    accountId: 'ACC-1001',
    name: 'Core platform renewal',
    arr: 1400000,
    stage: 'Closed Won'
  },
  {
    id: 'OPP-2002',
    accountId: 'ACC-1001',
    name: 'Expansion - Warehousing',
    arr: 350000,
    stage: 'Proposal'
  },
  {
    id: 'OPP-2003',
    accountId: 'ACC-1002',
    name: 'Telehealth rollout',
    arr: 900000,
    stage: 'Closed Won'
  },
  {
    id: 'OPP-2004',
    accountId: 'ACC-1003',
    name: 'Data lake upgrade',
    arr: 650000,
    stage: 'Closed Won'
  },
  {
    id: 'OPP-2005',
    accountId: 'ACC-1004',
    name: 'New store analytics',
    arr: 450000,
    stage: 'Discovery'
  },
  {
    id: 'OPP-2006',
    accountId: 'ACC-1005',
    name: 'IoT field sensors',
    arr: 1200000,
    stage: 'Closed Lost'
  },
  {
    id: 'OPP-2007',
    accountId: 'ACC-1006',
    name: 'STEM partnership',
    arr: 300000,
    stage: 'Closed Won'
  }
];

const internetCompanies = [
  {
    id: 'EXT-3001',
    name: 'Northwind Logistics',
    region: 'North America',
    industry: 'Logistics',
    estimatedArr: 1700000,
    source: 'Owler'
  },
  {
    id: 'EXT-3002',
    name: 'Bluejay Health',
    region: 'North America',
    industry: 'Healthcare',
    estimatedArr: 980000,
    source: 'Public filings'
  },
  {
    id: 'EXT-3003',
    name: 'Sakura Analytics',
    region: 'APAC',
    industry: 'SaaS',
    estimatedArr: 720000,
    source: 'Company site'
  },
  {
    id: 'EXT-3004',
    name: 'Brightfield Retail',
    region: 'EMEA',
    industry: 'Retail',
    estimatedArr: 560000,
    source: 'Industry report'
  },
  {
    id: 'EXT-3005',
    name: 'Andes Energy',
    region: 'LATAM',
    industry: 'Energy',
    estimatedArr: 1300000,
    source: 'Press release'
  },
  {
    id: 'EXT-3006',
    name: 'Polar Labs',
    region: 'North America',
    industry: 'SaaS',
    estimatedArr: 2000000,
    source: 'Crunchbase'
  },
  {
    id: 'EXT-3007',
    name: 'Westbridge Insurance',
    region: 'EMEA',
    industry: 'FinTech',
    estimatedArr: 850000,
    source: 'PitchBook'
  },
  {
    id: 'EXT-3008',
    name: 'Nimbus Education',
    region: 'North America',
    industry: 'Education',
    estimatedArr: 420000,
    source: 'EdTech review'
  },
  {
    id: 'EXT-3009',
    name: 'Acme Retail Co',
    region: 'APAC',
    industry: 'Retail',
    estimatedArr: 600000,
    source: 'Market scan'
  }
];

const activeOpportunityStages = new Set([
  'Closed Won',
  'Discovery',
  'Negotiation',
  'Proposal'
]);

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

const normalizeCompanyName = name =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim();

const accountArrById = salesforceOpportunities.reduce((totals, opportunity) => {
  if (!activeOpportunityStages.has(opportunity.stage)) {
    return totals;
  }
  const currentTotal = totals[opportunity.accountId] || 0;
  totals[opportunity.accountId] = currentTotal + opportunity.arr;
  return totals;
}, {});

const accountByNormalizedName = salesforceAccounts.reduce((index, account) => {
  index[normalizeCompanyName(account.name)] = account;
  return index;
}, {});

const formatCurrency = value => currencyFormatter.format(value);

const uniqueSorted = values => Array.from(new Set(values)).sort();

const regionOptions = ['All', ...uniqueSorted(internetCompanies.map(c => c.region))];
const industryOptions = [
  'All',
  ...uniqueSorted(internetCompanies.map(c => c.industry))
];

const maxExternalArr = Math.max(...internetCompanies.map(c => c.estimatedArr));

const AccountEnrollmentPage = () => {
  const [region, setRegion] = useState('All');
  const [industry, setIndustry] = useState('All');
  const [minArr, setMinArr] = useState('0');
  const [maxArr, setMaxArr] = useState(String(maxExternalArr));
  const [showEnrolled, setShowEnrolled] = useState(true);
  const [showNotEnrolled, setShowNotEnrolled] = useState(true);

  const filteredCompanies = useMemo(() => {
    const minValue = minArr === '' ? 0 : Number(minArr);
    const maxValue =
      maxArr === '' ? Number.POSITIVE_INFINITY : Number(maxArr);

    return internetCompanies
      .filter(company => {
        if (region !== 'All' && company.region !== region) {
          return false;
        }
        if (industry !== 'All' && company.industry !== industry) {
          return false;
        }
        if (company.estimatedArr < minValue || company.estimatedArr > maxValue) {
          return false;
        }
        return true;
      })
      .map(company => {
        const account = accountByNormalizedName[
          normalizeCompanyName(company.name)
        ];
        const orgArr = account ? accountArrById[account.id] || 0 : 0;
        const inOrg = Boolean(account);
        return {
          ...company,
          inOrg,
          accountId: account ? account.id : null,
          orgArr,
          orgRegion: account ? account.region : null,
          orgIndustry: account ? account.industry : null
        };
      })
      .filter(company => {
        if (company.inOrg && !showEnrolled) {
          return false;
        }
        if (!company.inOrg && !showNotEnrolled) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [industry, maxArr, minArr, region, showEnrolled, showNotEnrolled]);

  const enrolledCount = filteredCompanies.filter(company => company.inOrg).length;
  const notEnrolledCount = filteredCompanies.length - enrolledCount;

  return (
    <Fragment>
      <Helmet title='Account Enrollment Matching | freeCodeCamp.org' />
      <Spacer />
      <Grid className='enrollment-app'>
        <Row>
          <Col md={8} mdOffset={2} xs={12}>
            <h2 className='text-center'>Account Enrollment Matching</h2>
            <p className='enrollment-app__intro'>
              Compare Salesforce accounts and opportunity ARR with internet
              sourced company data. Filter by region, industry, and ARR to see
              which companies are already enrolled in your org.
            </p>
          </Col>
        </Row>
        <Row className='enrollment-app__filters'>
          <Col sm={6} md={3} xs={12}>
            <FormGroup controlId='filter-region'>
              <ControlLabel>Region</ControlLabel>
              <FormControl
                componentClass='select'
                onChange={event => setRegion(event.target.value)}
                value={region}
              >
                {regionOptions.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </FormControl>
            </FormGroup>
          </Col>
          <Col sm={6} md={3} xs={12}>
            <FormGroup controlId='filter-industry'>
              <ControlLabel>Industry</ControlLabel>
              <FormControl
                componentClass='select'
                onChange={event => setIndustry(event.target.value)}
                value={industry}
              >
                {industryOptions.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </FormControl>
            </FormGroup>
          </Col>
          <Col sm={6} md={3} xs={12}>
            <FormGroup controlId='filter-min-arr'>
              <ControlLabel>ARR min (USD)</ControlLabel>
              <FormControl
                min='0'
                onChange={event => setMinArr(event.target.value)}
                placeholder='0'
                step='50000'
                type='number'
                value={minArr}
              />
            </FormGroup>
          </Col>
          <Col sm={6} md={3} xs={12}>
            <FormGroup controlId='filter-max-arr'>
              <ControlLabel>ARR max (USD)</ControlLabel>
              <FormControl
                min='0'
                onChange={event => setMaxArr(event.target.value)}
                placeholder={String(maxExternalArr)}
                step='50000'
                type='number'
                value={maxArr}
              />
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col md={8} mdOffset={2} xs={12}>
            <div className='enrollment-app__filter-toggle'>
              <label htmlFor='filter-enrolled'>
                <input
                  checked={showEnrolled}
                  className='enrollment-app__checkbox'
                  id='filter-enrolled'
                  onChange={event => setShowEnrolled(event.target.checked)}
                  type='checkbox'
                />
                <span>Show enrolled</span>
              </label>
              <label htmlFor='filter-not-enrolled'>
                <input
                  checked={showNotEnrolled}
                  className='enrollment-app__checkbox'
                  id='filter-not-enrolled'
                  onChange={event => setShowNotEnrolled(event.target.checked)}
                  type='checkbox'
                />
                <span>Show not enrolled</span>
              </label>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={8} mdOffset={2} xs={12}>
            <div className='enrollment-app__summary'>
              <span>Total matches: {filteredCompanies.length}</span>
              <span>Enrolled: {enrolledCount}</span>
              <span>Not enrolled: {notEnrolledCount}</span>
            </div>
          </Col>
        </Row>
        <Row>
          <Col xs={12}>
            <div className='table-responsive'>
              <Table condensed={true} striped={true}>
                <thead>
                  <tr>
                    <th className='text-center'>Enrolled</th>
                    <th>Company</th>
                    <th>Region</th>
                    <th>Industry</th>
                    <th>Internet ARR</th>
                    <th>Org ARR</th>
                    <th>Match details</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCompanies.length === 0 ? (
                    <tr>
                      <td className='text-center' colSpan='7'>
                        No companies match the current filters.
                      </td>
                    </tr>
                  ) : (
                    filteredCompanies.map(company => (
                      <tr key={company.id}>
                        <td className='text-center'>
                          <input
                            aria-label={`Enrollment status for ${company.name}`}
                            checked={company.inOrg}
                            className='enrollment-app__checkbox'
                            readOnly={true}
                            type='checkbox'
                          />
                        </td>
                        <td>
                          <strong>{company.name}</strong>
                          <span
                            className={`enrollment-app__status ${
                              company.inOrg
                                ? 'enrollment-app__status--in'
                                : 'enrollment-app__status--out'
                            }`}
                          >
                            {company.inOrg ? 'In org' : 'Not in org'}
                          </span>
                        </td>
                        <td>{company.region}</td>
                        <td>{company.industry}</td>
                        <td>{formatCurrency(company.estimatedArr)}</td>
                        <td>
                          {company.inOrg
                            ? formatCurrency(company.orgArr)
                            : '--'}
                        </td>
                        <td className='enrollment-app__notes'>
                          {company.inOrg
                            ? `Account ${company.accountId} - ${company.orgRegion} / ${company.orgIndustry}`
                            : `External source: ${company.source}`}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </div>
            <p className='enrollment-app__footnote'>
              Demo data only. Replace the sample arrays with Salesforce and
              external data provider APIs to keep this list in sync.
            </p>
          </Col>
        </Row>
      </Grid>
    </Fragment>
  );
};

AccountEnrollmentPage.displayName = 'AccountEnrollmentPage';

export default AccountEnrollmentPage;
