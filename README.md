
You are my senior Azure DevOps implementation partner. I am building PrintDesk, a static HTML/CSS/JavaScript campus print-job application. I will attach (1) my ZIP containing work already completed, (2) PrintDesk_GitHub_Capstone_Requirements.pdf, (3) PrintDesk_GitHub_Evaluation_Rubric.docx, and (4) this command guide.

FIRST: inspect the ZIP completely and produce an inventory: existing files, what is complete, missing requirements, failing tests, and a requirement-by-requirement gap table. Treat the ZIP as the source of truth for completed work. Do not claim a task is done unless its files or test evidence demonstrate it. Do not rewrite or remove the completed frontend. Preserve existing localStorage key, logic, UI, and V1 data compatibility. Ask for missing trainer-approved Azure values instead of inventing them.

TARGET: implement all remaining requirements of the attached documents, not a different architecture. Static site, no backend/database/npm install/Docker required. Use one trainer-assigned Azure resource group; Terraform creates VNet, subnet, NSG, NIC, Standard public IP, Ubuntu VM and managed disk, using approved region/SKU/tags and trainer-provided VM runtime managed identity. Restrict SSH to approved team IP and bind Nginx app and Grafana/monitoring services to loopback. Configure native services idempotently with Ansible: Nginx, Azure CLI, unzip, Prometheus, Blackbox Exporter, Node Exporter and Grafana OSS. Explain monitoring access through SSH tunnel.

Use the trainer-approved private GitHub repo and GitHub-hosted Actions runner. Create .github/workflows/ci-cd.yml with PR validation only (Node tests, JS syntax, HTTP smoke tests) and main-only deployment using Azure Login OIDC. No Azure tokens on PR jobs. Version and SHA stamp version.json; ZIP only site contents; publish ZIP and SHA256 checksum as Actions artifacts. Upload to trainer-prepared private Azure Blob container. Use Azure Run Command on the exact VM; VM managed identity downloads the ZIP, verifies checksum, stages release in versioned directory, checks files and HTTP endpoints, switches atomically, verifies version/SHA and rolls back on failure. Inspect Run Command output and fail workflow if deployment fails. Serialize deployments without cancelling an in-progress release. Record build ID, commit, status, UTC timestamps, previous/current release.

Implement monitoring dashboards for probe success, 5-minute availability, probe latency in milliseconds and p95 when sufficient samples exist, HTTP status, CPU, memory, disk; alert on 1-minute probe failure and sustained latency above 500 ms, including no-data handling. Define SLI = successful observed probes / total observed probes, SLO 99%, error budget 1%; include observed sample count and the co-located-monitoring blind spot. Add V1/V2 release annotations. Use Nginx logs; do not invent server-side print-job metrics.

After V1 is working and deployed, implement V2 in a feature branch: mandatory print mode Monochrome INR 2/page or Colour INR 8/page, calculated charge, show mode/rate/charge, reject missing/unknown modes, preserve V1 records and display Not priced for old records. Keep the same localStorage key. Update release to 2.0.0, retain seven existing tests and add tests for both rates, 1/500 page boundaries, invalid modes and V1 compatibility. Demonstrate a genuinely failing test then fix it, PR review and automatic deployment from main. Do not fake screenshots, CI results, approvals, cloud resources or test evidence.

Provide a complete repository tree and the FULL contents of every new/modified file, one file at a time, including Terraform variables/outputs/.gitignore, Ansible, GitHub Actions, deployment and rollback scripts, Prometheus/Grafana configuration and dashboard JSON, tests, README, architecture diagram source, evidence checklist and cleanup steps. Clearly mark each file as KEEP, ADD or MODIFY and explain why. For every step specify exactly where commands run: local Ubuntu terminal, Azure VM SSH shell, GitHub UI or Azure Portal; show expected outputs and verification. Follow requirements/rubric exactly. Stop before consequential operations (terraform apply/destroy, release deployment, outage drill) and request my explicit go-ahead. Never create role assignments, service principals, federated credentials, access keys or shared trainer resources. Do not expose secrets in source or output. Do not silently replace missing values with fake ones.

START by auditing the uploaded ZIP and documents, reporting completed vs remaining work. Then give the smallest safe next step and the exact files/commands for it. Do not jump ahead or repeat already successful steps. If a command fails, diagnose its actual output before changing anything else.

SECTION B - COMMAND REFERENCE (UBUNTU LOCAL MACHINE)
-----------------------------------------------------
# Replace placeholders <...> with real values. Do not run placeholder commands unchanged.
# Extract ZIP into a separate working directory, preserving the original ZIP:
mkdir -p ~/Desktop/PrintDesk
unzip -l /path/to/completed-work.zip
unzip /path/to/completed-work.zip -d ~/Desktop/PrintDesk
cd ~/Desktop/PrintDesk
find . -maxdepth 3 -type f | sort

# Local prerequisites (frontend is already done; verify rather than rebuild):
python3 --version
node --version  # Node.js 20 or newer required
terraform version
ansible --version
az version
git --version

# Local V1 tests and static server (run in project root, assuming site/ and tests/ exist):
node --test tests/logic.test.js
find site -name '*.js' -type f -exec node --check {} \;
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
# In a DIFFERENT local Ubuntu terminal:
curl -fI http://127.0.0.1:8000/
curl -fsS http://127.0.0.1:8000/health.json
curl -fsS http://127.0.0.1:8000/version.json
# Stop the server with Ctrl+C in its terminal.
# Manual V1 checks: PD-101 Training notes 25 pages, duplicate rejected;
# PD-102 Assignment 10 pages; mark PD-101 completed; refresh; total 35 pages.

SECTION C - AZURE AND TERRAFORM (LOCAL UBUNTU TERMINAL)
-------------------------------------------------------
az login
az account list --output table
az account set --subscription '<TRAINER_APPROVED_SUBSCRIPTION_ID>'
az account show --output table
az group show --name '<TRAINER_ASSIGNED_RESOURCE_GROUP>' --output table
# Do not create/modify trainer-owned identities, RBAC or shared resources.
cd ~/Desktop/PrintDesk/terraform
terraform fmt -recursive
terraform init
terraform validate
terraform plan -out=tfplan
terraform show tfplan
# Have plan reviewed. Only after trainer/user approval:
terraform apply tfplan
terraform output
terraform plan  # expect no unintended changes
# Keep tfplan, terraform.tfstate, *.tfstate.*, .terraform/ and secrets out of Git.
# Use trainer-approved backend/state location; do not assume local state is acceptable.

SECTION D - VM CONFIGURATION (LOCAL UBUNTU TERMINAL)
----------------------------------------------------
cd ~/Desktop/PrintDesk/ansible
ansible --version
ansible-inventory -i inventory.ini --list
ansible all -i inventory.ini -m ping
ansible-playbook -i inventory.ini playbook.yml --check --diff
# Review changes and run only when authorized:
ansible-playbook -i inventory.ini playbook.yml
ansible-playbook -i inventory.ini playbook.yml --check --diff
# Ansible must install/configure native Nginx, Azure CLI, unzip,
# Prometheus, Blackbox Exporter, Node Exporter and Grafana OSS.

SECTION E - VM VERIFICATION (LOCAL SSH, THEN AZURE VM SHELL)
-----------------------------------------------------------
# Local Ubuntu terminal: approved SSH access only
chmod 600 /path/to/<TEAM_PRIVATE_KEY>
ssh -i /path/to/<TEAM_PRIVATE_KEY> <VM_USER>@<VM_PUBLIC_IP>
# Inside Azure VM SSH shell:
sudo systemctl status nginx --no-pager
sudo systemctl status prometheus --no-pager
sudo systemctl status grafana-server --no-pager
sudo systemctl status prometheus-node-exporter --no-pager
# Blackbox service name may differ; check actual Ansible unit name.
sudo ss -lntp
curl -fsS http://127.0.0.1/health.json
curl -fsS http://127.0.0.1/version.json
sudo nginx -t
sudo journalctl -u nginx -n 50 --no-pager
sudo tail -n 50 /var/log/nginx/access.log
sudo tail -n 50 /var/log/nginx/error.log
exit
# Local Ubuntu terminal, keep running for browser access:
ssh -N -i /path/to/<TEAM_PRIVATE_KEY> -L 127.0.0.1:8080:127.0.0.1:80 -L 127.0.0.1:3000:127.0.0.1:3000 <VM_USER>@<VM_PUBLIC_IP>
# Open http://127.0.0.1:8080/ and http://127.0.0.1:3000/

SECTION F - GIT/GITHUB (LOCAL UBUNTU TERMINAL + GITHUB UI)
----------------------------------------------------------
cd ~/Desktop/PrintDesk
git status
git branch --show-current
git remote -v
# If not yet a repo, initialize only after checking ZIP content and approved repo URL:
# git init
# git remote add origin <TRAINER_APPROVED_PRIVATE_REPO_URL>
# Ensure .gitignore excludes Terraform state/plans, private keys, secrets.
git add .
git diff --cached --stat
git commit -m 'Add PrintDesk project baseline'
# Push to an approved branch, not directly to protected main.
# V2 development after successful V1 release:
git switch -c feature/print-mode-v2
node --test tests/logic.test.js
git add .
git commit -m 'Add V2 print mode and estimated charges'
git push -u origin feature/print-mode-v2
# In GitHub UI: create PR to main, show intentional failed test then fix,
# obtain review and merge only after checks pass.
# CI/CD is GitHub-hosted: no self-hosted runner installation required.
# Workflow path: .github/workflows/ci-cd.yml
# GitHub Actions should run tests, package ZIP + SHA256, use OIDC on main,
# upload to Blob and deploy via Azure Run Command with checksum and rollback.

SECTION G - RELEASE / MONITORING / EVIDENCE
-------------------------------------------
# Local inspection of a produced release artifact:
unzip -l <RELEASE_ZIP>
sha256sum <RELEASE_ZIP>
sha256sum -c <CHECKSUM_FILE>  # only if filename/path matches checksum entry
# VM loopback checks after release:
curl -fsS http://127.0.0.1/health.json
curl -fsS http://127.0.0.1/version.json
# Prometheus queries (from VM if port 9090 is loopback):
curl -fsS 'http://127.0.0.1:9090/-/ready'
curl -fsS 'http://127.0.0.1:9090/api/v1/query?query=probe_success'
# Probe success: 1 success, 0 failure. Demo SLO 99%, budget 1%.
# Latency threshold 500ms; Grafana should display probe duration in ms.
# Review monitoring dashboard and release annotations via SSH tunnel.
# Controlled outage ONLY with trainer approval, AFTER monitoring works:
# sudo systemctl stop nginx
# Observe probe alert; record times; then restore promptly:
# sudo systemctl start nginx
# sudo systemctl is-active nginx
# Demonstrate rollback using a controlled TEST release, not production data.
# Evidence: seven V1 tests, local app, reviewed Terraform plan, second plan,
# Azure VM/NSG/identity, GitHub PR checks, V1/V2 run IDs and SHAs,
# ZIP/checksum, release logs, failed CI, rollback, Grafana, alert and recovery.
# Cleanup ONLY after trainer approval, from local Terraform directory:
# terraform plan -destroy
# terraform destroy
# Never delete trainer/shared resources or identity assignments.

SECTION H - IMPORTANT PRE-FLIGHT VALUES TO REQUEST FROM TRAINER
----------------------------------------------------------------
1. Approved Azure subscription ID, existing team resource group, region, VM size, naming/tags.
2. Approved source IP/CIDR for SSH, VM username and public SSH key.
3. Trainer-supplied VM managed identity resource ID.
4. Private Blob storage account/container and permitted blob prefix.
5. GitHub private repo, OIDC client ID, tenant ID, subscription ID,
   approved branch/environment and trainer-created federation/RBAC.
6. Approved Terraform state backend and permitted resource scope.
7. VM resource ID and approval for Azure Run Command deployment.

Do not use AWS_PROFILE, EC2, AWS IAM, ECR, self-hosted runners, Docker or Flask
just because they appeared in previous GreenGrid Energy/CinePass projects.
Reuse the workflow concepts, not the old provider-specific commands.
