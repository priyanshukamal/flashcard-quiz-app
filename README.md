Case Study ID: ITG-008
1. Business Scenario
ITTechGenie regularly recruits software developers, cloud engineers, technical trainers, and testing professionals.
Currently, the recruitment team receives candidate profiles through emails and maintains candidate information in separate
spreadsheets. As applications grow, recruiters find it difficult to track interview stages, maintain candidate status, and
identify applicants awaiting review.
The HR department has requested a Recruitment and Applicant Tracking Portal to organize candidate records and monitor
the recruitment workflow. The engineering team must use OpenAI-assisted vibe coding and establish automated
development, testing, and deployment.
You have joined ITTechGenie as a Junior Cloud and DevOps Engineer. Your team is responsible for delivering the application
and deploying it to AWS using the technologies specified below.
2. Project Requirements
A. Application Development
1. Develop a responsive Recruitment and Applicant Tracking Portal using OpenAI-assisted vibe coding.
2. Provide a candidate registration form with candidate name, candidate ID, email, applied role, experience, and skills.
3. Generate unique application reference IDs and prevent duplicates.
4. Display all registered candidates in a recruitment dashboard.
5. Support Applied, Screening, Interview Scheduled, Selected, and Rejected statuses.
6. Provide functionality to update candidate recruitment stages.
7. Support filtering candidates by applied role and recruitment status.
8. Display candidate counts for each recruitment stage.
9. Preserve candidate records after browser refresh using browser-based storage.
10. Validate required information and provide a professional user interface.
B. Source Code Management
11. Maintain the complete application source code in a GitHub repository.
12. Maintain meaningful commits and version history.
13. Use feature branches and pull requests for application enhancements.
14. Merge reviewed and approved changes into the main branch.
C. CI/CD Automation
15. Establish an automated CI/CD pipeline using GitHub Actions.
16. Trigger automated validation and testing whenever new code is pushed.
Recruitment and Applicant Tracking Portal
Maximum Marks: 100
17. Prevent application deployment when automated tests fail.
18. Automatically deploy approved changes from the main branch to AWS EC2.
19. Ensure application deployment does not require manual file copying.
D. Application Testing
20. Include automated tests to validate required application files and components.
21. Validate candidate registration, unique reference IDs, stage updates, filtering, counts, input validation, and
browser-based persistence.
22. Demonstrate successful and failed test executions.
23. Ensure failed tests block the deployment process.
E. AWS Infrastructure Provisioning
24. Provision AWS infrastructure using Terraform in the Mumbai (ap-south-1) region.
25. Include a VPC, public subnet, Internet Gateway, route table, and security group.
26. Provision an Amazon Linux EC2 instance to host the application.
27. Configure appropriate IAM permissions and AWS Systems Manager access for automated deployment.
28. Ensure infrastructure is created and managed using Terraform rather than manual EC2 provisioning.
F. Web Server Configuration
29. Install and configure Apache HTTP Server to host the application.
30. Configure Nginx as the public-facing reverse proxy for Apache.
31. Make the application accessible through the EC2 public IP address using HTTP.
32. Ensure Apache and Nginx services are running correctly.
G. Application Release and Recovery
33. Successfully deploy the initial recruitment portal version (v1.0).
34. Release version v1.1 with an enhanced recruitment status dashboard through GitHub Actions.
35. Demonstrate that the updated version is automatically deployed to EC2.
36. Demonstrate a faulty deployment scenario.
37. Restore the previous working application version through rollback.
38. Verify that the application remains accessible after recovery.
3. Final Submission Requirements
No. Deliverable Expected submission
1 Working application Functional Recruitment and Applicant Tracking
Portal
2 OpenAI development evidence Prompts and generated application evidence
3 GitHub repository Repository URL containing complete source code
4 Version control Commit history, branch, and pull request
evidence
5 CI/CD pipeline GitHub Actions YAML and successful execution
logs
6 Testing Automated test results and failure
demonstration
7 Terraform Terraform configuration files and successful
provisioning evidence
8 AWS infrastructure EC2 instance, network, and security
configuration evidence
9 Apache and Nginx Web server configuration and verification
evidence
10 Application deployment Public application URL and successful v1.0/v1.1
deployment evidence
11 Rollback Failed deployment and successful recovery
evidence
12 Project documentation README, architecture diagram, and final
demonstration
4. Assessment Rubrics
No. Assessment criteria Marks
1
Project understanding and
architecture 10
2
OpenAI-assisted application
development 15
3
Git and GitHub source code
management 10
4 CI/CD pipeline automation 15
5
Automated testing and failure
handling 15
6
Terraform and AWS EC2
provisioning 15
7 Apache and Nginx configuration 10
8
Application deployment, rollback,
and demonstration 10
TOTAL 100
5. Final Acceptance Criteria
• A functional portal that registers candidates, updates recruitment stages, filters records, and displays stage counts.
• Application source code maintained in GitHub.
• Automated testing and CI/CD execution.
• AWS infrastructure provisioned using Terraform.
• Application hosting through Apache and Nginx.
• Successful automatic deployment of an application update.
• Prevention of deployment when tests fail.
• Successful rollback after a faulty deployment.
• Complete project documentation and evidence.
Project scope: OpenAI, vibe coding, Git, GitHub, GitHub Actions, testing, Terraform, AWS EC2, IAM, Systems Manager,
Apache, and Nginx. Use synthetic candidate data only for this public HTTP training demo.
Excluded: Cloud billing, cost analysis, databases, Kubernetes, and technologies outside the defined project scope.
