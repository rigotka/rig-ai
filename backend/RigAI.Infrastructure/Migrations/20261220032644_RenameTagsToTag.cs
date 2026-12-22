using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RigAI.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class RenameTagsToTag : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Tags",
                table: "Subjects",
                newName: "Tag");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Tag",
                table: "Subjects",
                newName: "Tags");
        }
    }
}
